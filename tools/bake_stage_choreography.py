"""Mac-only Blender Bezier timing for semantic game actions, not cloud video."""
import bpy, json, argparse
from pathlib import Path
CURVES={
 'open':[(0,0),(.12,0),(.43,1),(.8,1),(1,1)],
 'travel':[(0,0),(.2,0),(.75,.92),(.9,1),(1,1)],
 'reach':[(0,0),(.12,0),(.42,1),(.8,1),(1,1)],
 'return':[(0,0),(.15,0),(.4,1),(.61,1),(.9,0),(1,0)],
 'anticipation':[(0,0),(.12,-1),(.25,0),(.4,0),(1,0)],
 'hop':[(0,0),(.15,0),(.27,1),(.38,0),(.5,.8),(.62,0),(.74,.5),(.85,0),(1,0)],
 'sway':[(0,0),(.16,-1),(.33,1),(.5,-1),(.67,1),(.84,-.5),(1,0)],
 'reveal':[(0,0),(.15,0),(.3,.25),(.52,1),(.85,1),(1,1)],
 'flash':[(0,0),(.43,0),(.46,1),(.54,0),(1,0)],
 'nod':[(0,0),(.3,0),(.42,1),(.54,-.5),(.65,.3),(.82,0),(1,0)]}
p=argparse.ArgumentParser();p.add_argument('--output',type=Path,required=True);p.add_argument('--project',type=Path,required=True);args=p.parse_args()
bpy.ops.wm.read_factory_settings(use_empty=True);scene=bpy.context.scene;scene.render.fps=30;scene.frame_end=144
result={}
for name,keys in CURVES.items():
 ob=bpy.data.objects.new(name,None);scene.collection.objects.link(ob)
 for t,v in keys:ob.location.x=v;ob.keyframe_insert(data_path='location',index=0,frame=t*144)
 for layer in ob.animation_data.action.layers:
  for strip in layer.strips:
   for bag in strip.channelbags:
    for c in bag.fcurves:
     for k in c.keyframe_points:k.interpolation='BEZIER';k.handle_left_type=k.handle_right_type='AUTO_CLAMPED'
 values=[]
 for f in range(145):scene.frame_set(f);values.append(round(ob.location.x,6))
 result[name]=values
args.project.parent.mkdir(parents=True,exist_ok=True);scene.frame_set(0);bpy.ops.wm.save_as_mainfile(filepath=str(args.project.resolve()))
args.output.write_text('// Mac-baked Blender Bezier performance curves.\nexport const STAGE_MOTION='+json.dumps({'tool':'Blender '+bpy.app.version_string,'curves':result},separators=(',',':'))+';\n')
print('Baked',len(result),'semantic choreography controls.')
