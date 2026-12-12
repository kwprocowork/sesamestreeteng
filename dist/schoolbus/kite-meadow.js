import {SchoolTHREE as T, schoolMaterial as material} from './core.js?v=104';
import {parkKit} from './park-kit.js?v=104';
import {episodePlan} from './episode-plan.js?v=148';
import {episodeGround} from './episode-ground.js?v=104';
import {makeClassmate} from '../stationery.js?v=104';
import {KITE_KING, KITE_HOSTS, KITE_SCENERY} from '../kite-and-king.js?v=148';

const gold = 0xf1bd4f;
const violet = 0x77538a;
const point = (x, y, z) => new T.Vector3(x, y, z);
const clamp = value => Math.min(1, Math.max(0, value));
const ease = value => { const u = clamp(value); return u * u * (3 - 2 * u); };
const wave = value => Math.sin(Math.PI * clamp(value));

function group(parent, name, x = 0, y = 0, z = 0) {
  const node = new T.Group();
  node.name = name;
  node.position.set(x, y, z);
  parent?.add(node);
  return node;
}

function mesh(parent, geometry, color, x, y, z) {
  const node = new T.Mesh(geometry, material(color));
  node.position.set(x, y, z);
  node.castShadow = node.receiveShadow = true;
  parent.add(node);
  return node;
}

function oval(k, parent, color, x, y, z, width, height, depth) {
  const node = k.orb(1, x, y, z, color, parent);
  node.scale.set(width, height, depth);
  return node;
}

function line(parent, points, radius, color) {
  const path = new T.CatmullRomCurve3(points.map(([x, y, z]) => point(x, y, z)));
  return mesh(parent, new T.TubeGeometry(path, 24, radius, 6, false), color, 0, 0, 0);
}

function crown(parent, radius) {
  const k = parkKit(parent);
  mesh(parent, new T.CylinderGeometry(radius, radius * .94, .16, 28, 1, true),
    gold, 0, .08, 0).material.side = T.DoubleSide;
  const vertices = [];
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const edge = angle => [radius * Math.cos(angle), .13, radius * Math.sin(angle)];
    vertices.push(...edge(a - .20), ...edge(a + .20),
      radius * Math.cos(a), .43, radius * Math.sin(a));
    k.orb(.055, radius * Math.cos(a), .43, radius * Math.sin(a), gold);
    k.orb(.052, radius * Math.cos(a), .12, radius * Math.sin(a), i % 2 ? 0x75c8c1 : 0xdc6880);
  }
  const geometry = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute(vertices, 3));
  geometry.computeVertexNormals();
  mesh(parent, geometry, gold, 0, 0, 0).material.side = T.DoubleSide;
}

function king(root) {
  const k = parkKit(root);
  k.box(3.9, .24, 2.8, 0, .12, -.20, 0xe2c4a0);
  k.box(2.35, .45, 1.8, 0, .46, -.18, 0x96634c);
  k.box(2.3, .22, 1.75, 0, .75, -.18, 0xb95271);
  k.box(2.25, 2.95, .29, 0, 1.98, -.97, 0xae7152);
  k.box(1.92, 2.55, .21, 0, 2.04, -.76, 0x9c4972);
  for (const x of [-1.08, 1.08]) {
    k.box(.24, 1.05, 1.58, x, 1.03, -.17, 0xb88157);
    k.orb(.18, x, 1.61, .40, gold);
    k.orb(.15, x, 3.53, -.97, gold);
  }
  const actor = group(root, 'The crowned king', 0, .83, -.12);
  actor.userData.gameplayRole = 'king';
  const skin = 0xd99869;
  oval(k, actor, 0xbd455b, 0, .62, -.18, .77, .77, .32);
  oval(k, actor, 0xf2cb79, 0, .55, .10, .55, .63, .45);
  for (const side of [-1, 1]) {
    oval(k, actor, violet, side * .27, .18, .47, .23, .19, .45);
    oval(k, actor, 0x553a45, side * .27, .06, .76, .22, .15, .29);
  }
  const head = group(actor, 'King’s face', 0, 1.45, .05);
  oval(k, head, skin, 0, 0, 0, .51, .57, .45);
  oval(k, head, 0x6f4644, 0, .31, -.12, .53, .34, .40);
  oval(k, head, 0x6f4644, 0, -.29, .24, .42, .28, .25);
  oval(k, head, skin, 0, -.12, .42, .28, .19, .14);
  for (const side of [-1, 1]) {
    oval(k, head, skin, side * .49, 0, .01, .14, .18, .13);
    oval(k, head, 0x36273e, side * .17, .06, .421, .052, .069, .048);
    oval(k, head, 0xf8ebdb, side * .17 - .014, .08, .457, .016, .017, .014);
  }
  oval(k, head, 0xf1ac7b, 0, -.025, .46, .11, .075, .089);
  oval(k, head, 0x763f42, 0, -.18, .546, .095, .031, .013);
  crown(group(head, 'Golden crown', 0, .47, -.06), .45);
  const arm = group(actor, 'Waving arm', .51, .92, .14);
  oval(k, arm, 0xbd455b, .13, -.17, .13, .20, .34, .19);
  oval(k, arm, skin, .22, -.40, .21, .15, .17, .13);
  oval(k, actor, 0xbd455b, -.56, .65, .29, .18, .34, .18);
  return {arm, head, targets: [actor]};
}

function kiteFlight(root) {
  const k = parkKit(root);
  const reel = group(root, 'Blue ribbon reel', 0, .69, .18);
  k.box(1.45, .12, .96, 0, .62, .15, 0xd5af7f);
  for (const x of [-.58, .58]) k.box(.16, .60, .63, x, .30, .15, 0xa58162);
  for (const x of [-.36, .36])
    mesh(reel, new T.CylinderGeometry(.26, .26, .13, 20), 0x386c90, x, .14, 0).rotation.z = Math.PI / 2;
  mesh(reel, new T.CylinderGeometry(.17, .17, .7, 20), 0xf4d184, 0, .14, 0).rotation.z = Math.PI / 2;
  const sail = group(root, 'Diamond kite with ribbon tail', 0, 2.0, -.58);
  const tips = [[0, 1.12, 0], [-.9, .24, 0], [0, -.94, 0], [.9, .24, 0]];
  const palette = [0xffcf62, 0x4c94c8, 0xf28d5b, 0x65bfbe];
  tips.forEach((a, index) => {
    const b = tips[(index + 1) % 4];
    const geometry = new T.BufferGeometry().setAttribute('position', new T.Float32BufferAttribute([...a, 0, .22, .04, ...b], 3));
    geometry.computeVertexNormals();
    mesh(sail, geometry, palette[index], 0, 0, 0).material.side = T.DoubleSide;
  });
  for (const pair of [[tips[0], tips[2]], [tips[1], tips[3]]])
    line(sail, pair, .026, 0x836145);
  const trail = group(sail, 'Kite tail');
  line(trail, [[0, -.92, 0], [.12, -1.13, -.02], [.36, -1.4, 0], [.67, -1.64, -.12]], .022, 0x986c54);
  for (let i = 0; i < 3; i++) {
    const b = group(trail, 'Ribbon bow', .15 + i * .20, -1.12 - i * .22, 0);
    for (const side of [-1, 1])
      oval(k, b, palette[i], side * .105, 0, 0, .14, .079, .034).rotation.z = side * .34;
  }
  const tether = new T.Line(new T.BufferGeometry().setFromPoints([point(0, .85, .18), point(0, 2.2, -.58)]),
    new T.LineBasicMaterial({color: 0x614f43}));
  root.add(tether);
  tether.frustumCulled = false;
  return {sail, reel, trail, tether, targets: [reel, sail]};
}

function keyMesh(parent) {
  const k = parkKit(parent);
  mesh(parent, new T.TorusGeometry(.25, .082, 10, 28), gold, 0, .41, 0);
  k.box(.16, .67, .13, 0, -.03, 0, gold);
  k.box(.28, .13, .13, .08, -.30, 0, gold);
  k.box(.20, .12, .13, .043, -.10, 0, gold);
}

function kickLawn(root, kit) {
  const k = parkKit(root);
  const key = group(root, 'Golden key', -1.23, 1.04, .38);
  keyMesh(key);
  k.box(.72, .72, .66, -1.23, .35, .36, 0xd8af81);
  const ball = group(root, 'Kicking ball', .28, .33, .64);
  k.orb(.34, 0, 0, 0, 0xea806c, ball);
  for (let i = 0; i < 5; i++) {
    const angle = i * Math.PI * .4;
    k.orb(.12, Math.cos(angle) * .28, .10, Math.sin(angle) * .28, i % 2 ? 0xffdfa4 : 0xf9c076, ball);
  }
  const gate = group(root, 'Kicking goal', .27, 0, -2.68);
  const posts = parkKit(gate);
  for (const x of [-1.30, 1.30]) {
    posts.box(.19, 1.58, .19, x, .79, 0, 0xa47769);
    posts.orb(.15, x, 1.60, 0, gold);
  }
  posts.box(2.78, .18, .21, 0, 1.51, 0, 0xa47769);
  const latch = group(gate, 'Key latch and swinging gate', -1.24, 0, 0);
  for (const y of [.40, 1.02]) posts.box(2.48, .12, .13, 1.24, y, 0, 0x74b6ad, latch);
  for (const x of [.14, .7, 1.24, 1.78, 2.33]) posts.box(.10, .79, .11, x, .70, 0, 0x8bc5bc, latch);
  posts.box(.22, .25, .13, 2.16, .81, .12, gold, latch);
  const child = makeClassmate(root, false, kit, {coat: 0x4e7b8a, name: 'Bea’s kicking partner'});
  child.node.position.set(.78, 0, 1.02);
  child.node.rotation.y = -2.2;
  return {key, ball, latch, child, targets: [key, ball]};
}

function kangaroo(root, index) {
  const k = parkKit(root);
  const color = [0xba8960, 0xcf9b6e, 0xb27d57, 0xd59c6f][index];
  const cream = 0xf7d9ae;
  const size = [1, .85, .76, .98][index];
  root.scale.setScalar(size);
  oval(k, root, color, 0, .63, 0, .48, .64, .37);
  oval(k, root, cream, 0, .70, .259, .31, .46, .15);
  line(root, [[0, .39, -.18], [0, .18, -.52], [.17, .15, -.91], [.41, .21, -1.14]], .126, color);
  for (const side of [-1, 1]) {
    oval(k, root, color, side * .32, .37, .08, .28, .38, .29);
    oval(k, root, color, side * .29, .135, .38, .19, .13, .36);
    oval(k, root, color, side * .26, .75, .34, .093, .23, .11).rotation.z = side * .30;
  }
  const head = group(root, 'Perked ears and muzzle', 0, 1.28, .16);
  oval(k, head, color, 0, 0, 0, .35, .38, .31);
  oval(k, head, cream, 0, -.11, .24, .27, .19, .20);
  oval(k, head, 0x563740, 0, -.074, .426, .103, .065, .048);
  for (const side of [-1, 1]) {
    const ear = group(head, 'Long ear', side * .18, .42, -.03);
    ear.rotation.z = -side * .26;
    oval(k, ear, color, 0, .20, 0, .12, .31, .11);
    oval(k, ear, 0xeda99b, 0, .20, .065, .075, .23, .056);
    oval(k, head, 0x3c2e40, side * .15, .045, .266, .047, .068, .045);
    oval(k, head, 0xfff4cf, side * .15 - .013, .068, .30, .014, .014, .013);
  }
  const scarf = oval(k, root, [0x6b9fb2, 0xdf795f, 0xe4b250, 0x82a97a][index], 0, 1.00, .06, .32, .10, .28);
  scarf.rotation.x = .12;
  return head;
}

export function kiteMeadowGuide(parent, kit) {
  return makeClassmate(parent, true, kit, {coat: 0x77649d, name: 'Rowan, the meadow guide'}).node;
}

export function kiteMeadowProp(data, kit) {
  const root = group(null, data.name);
  const effect = data.effect;
  let parts;
  if (effect === 'kite-king') parts = king(root);
  else if (effect === 'kite-flight') parts = kiteFlight(root);
  else if (effect === 'kite-kick') parts = kickLawn(root, kit);
  else {
    const animals = Array.from({length: 4}, (_, i) => {
      const g = group(root, 'Kangaroo ' + (i + 1), (i - 1.5) * 1.13, 0, i % 2 ? -.32 : .14);
      return {g, head: kangaroo(g, i)};
    });
    parts = {animals, targets: animals.map(({g}) => g)};
  }
  root.kiteFX = {effect, ...parts};
  return root;
}

export function poseKiteMeadow(root, u, {result = false, reduced = false, player} = {}) {
  const effect = root.kiteFX;
  const t = reduced ? (u >= 1 ? 1 : .58) : u;
  if (effect.effect === 'kite-king') {
    const arm = wave(t) * 1.8;
    effect.arm.rotation.z = arm + (reduced ? 0 : wave(t) * Math.sin(t * 26) * .22);
    effect.head.rotation.x = .12 * arm;
    if (player?.userData.arms?.[1]) player.userData.arms[1].rotation.z = -.74 * wave(t);
    return;
  }
  if (effect.effect === 'kite-flight') {
    const rise = result ? 1 : ease(t * 2.3);
    effect.sail.position.set(rise * .56, 2 + rise * 2.5, -.58 - rise * .62);
    effect.sail.rotation.z = reduced ? 0 : wave(t) * Math.sin(t * 12) * .19;
    effect.trail.rotation.y = reduced ? 0 : wave(t) * Math.sin(t * 19) * .32;
    effect.reel.rotation.x = rise * .3;
    const tip = effect.sail.position;
    const pos = effect.tether.geometry.attributes.position;
    pos.setXYZ(1, tip.x, tip.y + .2, tip.z);
    pos.needsUpdate = true;
    return;
  }
  if (effect.effect === 'kite-kick') {
    const open = result ? 1 : ease((t - .33) / .23);
    const key = result ? 0 : ease(t / .29) * (1 - ease((t - .38) / .30));
    effect.key.position.set(-1.23 + key * 2.42, 1.04 - key * .23, .38 - key * 2.94);
    effect.key.rotation.y = key * 1.6;
    effect.latch.rotation.y = -open * 1.44;
    const kick = result ? 1 : ease((t - .57) / .39);
    effect.ball.position.set(.28, .33 + wave(kick) * .42, .64 - kick * 4.15);
    effect.ball.rotation.x = -kick * 17;
    const foot = result ? 0 : wave((t - .45) / .28);
    effect.child.feet[0].rotation.x = -.80 * foot;
    effect.child.feet[0].position.z = .17 + .30 * foot;
    if (player?.userData.legs?.[0]) player.userData.legs[0].rotation.x = reduced ? 0 : -.55 * foot;
    return;
  }
  let childHop = 0;
  for (const [i, {g, head}] of effect.animals.entries()) {
    const hop = wave((t - i * .20) / .26);
    g.position.y = hop * (reduced ? .15 : .57);
    head.rotation.z = hop * .16 * (i % 2 ? 1 : -1);
    childHop = Math.max(childHop, hop);
  }
  if (player) player.position.y = reduced ? 0 : childHop * .43;
}

export function buildKiteMeadow(root, kit) {
  const plan = episodePlan(KITE_KING.id);
  const [w, d] = plan.size;
  const center = plan.centre;
  const floor = new T.Mesh(new T.PlaneGeometry(w, d), material(0xc8e6aa, {
    map: episodeGround('garden', {...plan, stations: plan.approaches}), roughness: .93
  }));
  floor.rotation.x = -Math.PI / 2;
  floor.position.set(0, -.14, center);
  floor.name = 'Single continuous royal meadow with garden paths';
  floor.receiveShadow = true;
  root.add(floor);
  const k = parkKit(root);
  const horizon = group(root, 'Soft meadow hills');
  for (const [x, z, sx, sy, sz, color] of [
    [-23,-17,7,2.4,17,0xb7cb93], [23,-16,7,2.25,18,0xc4d4a3],
    [-14,-34,13,2.8,8,0xb9ca9a], [9,-36,14,4.1,8,0xc9d8a7],
    [-17,17,14,1.8,6,0xbecd97], [18,17,13,2.25,6,0xc9d6a1]
  ]) {
    const hill = oval(k, horizon, color, x, -1.4, z, sx, sy, sz);
    hill.castShadow = false;
    hill.userData.sceneryOnly = true;
  }
  const arbor = group(root, 'Open meadow entrance', 6.4, 0, 7.6);
  const a = parkKit(arbor);
  for (const x of [-2.5, 2.5]) {
    a.box(.32, 3.9, .33, x, 1.95, 0, 0xc8a47e);
    a.box(.52, .2, .55, x, 3.87, 0, 0xe8cba4);
  }
  a.box(5.81, .26, .49, 0, 3.96, 0, 0xd7b88a);
  for (let i = -5; i <= 5; i++) a.box(.15, .17, 1.29, i * .52, 4.13, 0, 0x9ab589);
  kit.labelBoard('Kite and King', 0, 3.67, .30, 3.4, arbor);
  for (const [x, z, s] of [[-16,4,1], [16,5,.9], [-16,-7,1.1], [16,-9,1],
    [-15,-24,1.2], [-8,-27,.9], [7,-27,1.1], [16,-24,1.1], [16,-17,.85]]) {
    k.tree(x, z, s);
    for (let i = 0; i < 4; i++)
      oval(k, root, [0x85ad70, 0x96ba73, 0xa4c177][i % 3], x + (i - 1.5) * .6, .27, z + .7, .55, .38, .45);
  }
  for (const [x,z] of [[-15,1],[-15,-12],[-13,-22],[14,1],[15,-12],[13,-23],[-5,-25],[5,-25]]) {
    for (let i = 0; i < 5; i++) {
      const px = x + (i - 2) * .33, pz = z + ((i * 2) % 3) * .23;
      k.box(.035, .34, .035, px, .16, pz, 0x76965b);
      k.orb(.115, px, .35, pz, [0xffd670, 0xf7b3b0, 0xfff0bc][i % 3]);
    }
  }
  k.bench(-13.8, 5, .32);
  k.bench(13.9, -4.7, -.47);
  const pond = group(root, 'Lily pond', 0, 0, -22.4);
  const bank = mesh(pond, new T.CylinderGeometry(2.70, 2.82, .16, 50), 0xb3bc98, 0, .01, 0);
  bank.scale.z = .67;
  const water = mesh(pond, new T.CircleGeometry(2.56, 50), 0x7fc4bf, 0, .098, 0);
  water.scale.y = .63;
  water.rotation.x = -Math.PI / 2;
  water.material.roughness = .26;
  for (let i = 0; i < 5; i++) {
    const x = -1.65 + i * .79, z = Math.sin(i * 2) * .8;
    oval(k, pond, 0x6eaa78, x, .118, z, .27, .025, .21);
    if (i % 2 === 0) k.orb(.089, x, .19, z, 0xf5bcc7, pond);
  }
  const display = group(root, 'Crown on a cushion', 0, .64, -.7);
  k.box(1.32, .75, .81, 0, .23, -.7, 0xc7a27f);
  k.box(1.06, .17, .7, 0, -.02, 0, 0xa96794, display);
  crown(group(display, 'Small gold crown', 0, .073, 0), .30);
  const interactions = [
    {g: display, name: 'Golden crown', line: KITE_SCENERY.crown, point: point(0, 0, 1.4),
      effect: t => {display.rotation.y = Math.sin(Math.PI * t) * .76;}},
    {g: pond, name: 'Lily pond', line: KITE_SCENERY.pond, point: point(0, 0, -19.9),
      effect: t => {water.material.roughness = .26 + .11 * Math.sin(Math.PI * t);}}
  ];
  interactions.forEach((item, i) => {
    item.home = item.g.position.clone();
    item.g.traverse(object => { object.userData.placePOI = i; });
  });
  return {
    floor, inside: false, kind: 'garden', referenceTheme: {sky: 0xcbe6ed},
    bounds: new T.Box3(point(-w/2, -.3, center-d/2), point(w/2, 5.5, center+d/2)),
    noWalk: [[-2.7,2.7,-24.2,-20.6],[-.8,.8,-1.2,-.22]],
    keepLearnersAtHome: true,
    castSpots: [[-13,-2],[-12,-14],[12,-21],[13,-1],[-14,-10],[14,-8],[-10,-22],[10,-22]].map(([x,z]) => point(x,0,z)),
    tourFeatures: [arbor, pond, display], interactions, episodeHosts: KITE_HOSTS
  };
}
