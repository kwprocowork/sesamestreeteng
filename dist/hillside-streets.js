// One shared grade for street meshes, the trail, pedestrians and the bicycle.
const clamp = (n,lo,hi) => Math.min(hi,Math.max(lo,n));
const smooth = t => t*t*(3-2*t);

export function townGrade(x,z) {
  const shore = smooth(clamp((Math.abs(x+4)-3.2)/18,0,1));
  const roll = 2.05 + 1.43*Math.sin((z+12)*.075) + .97*Math.cos((z-4)*.126);
  const rise = .038*Math.max(0,Math.abs(x+4)-7);
  const shoulder = .38*Math.sin(x*.123-z*.075);
  // A gentler neighbourhood grade leaves the existing canal and road alignment intact.
  return .41*shore*(roll+rise+shoulder);
}

export function townRoadX(column,z,lanes) {
  const row = lanes.findIndex(lane => lane >= z);
  if(row<1)return column;
  const a=lanes[row-1], b=lanes[row], span=b-a;
  if(span<.01)return column;
  const t=(z-a)/span, bend=Math.min(column===5?2.85:2.15,span*.23);
  const direction=column===5?(row%2?1:-1):column<0?1:-1;
  // The curve meets each bridge crossing with zero lateral grade.
  return column+direction*bend*Math.sin(t*Math.PI)**2;
}

export function townRoadZ(row,x) {
  // The cross street straightens at the canal and all north-south junctions.
  const direction=row===29?-1:1; // The harbour back street bends away from My House.
  if(x>5&&x<55)return row+direction*1.94*Math.sin((x-5)*Math.PI/50)**2;
  if(x< -4&&x> -55)return row+direction*1.72*Math.sin((x+55)*Math.PI/51)**2;
  return row;
}

export function physicalStreetPoint([x,z],lanes) {
  return lanes.includes(z)?[x,townRoadZ(z,x)]:[townRoadX(x,z,lanes),z];
}

export function streetLeg(a,b,lanes,columns) {
  const vertical=columns.includes(a[0]) && a[0]===b[0];
  const horizontal=a[1]===b[1] && lanes.includes(a[1]);
  if(!vertical&&!horizontal)return [a,b];
  const steps=Math.max(1,Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])/1.25));
  return Array.from({length:steps+1},(_,i)=>physicalStreetPoint(
    [a[0]+(b[0]-a[0])*i/steps,a[1]+(b[1]-a[1])*i/steps],lanes));

}
