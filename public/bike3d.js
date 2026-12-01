import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";

const MM = 0.01;
const WHEEL_RADIUS_MM = 372;
const TIRE_TUBE_MM = 56;
const RIM_RADIUS_MM = 311;
const FORK_LEG_Z = 0.5;
const STAY_Z_SEAT = 0.55;
const STAY_Z_CHAIN = 0.45;
const FRAME_Z = 0.14;

const deg = (d) => (d * Math.PI) / 180;

function unitCylinder() {
  return new THREE.CylinderGeometry(1, 1, 1, 14);
}

export function createViewer(container, bike) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x0a0d13);

  const camera = new THREE.PerspectiveCamera(45, 1, 0.05, 200);
  camera.position.set(6.5, 4.5, 9);

  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.target.set(6, 3, 0);

  scene.add(new THREE.HemisphereLight(0xbcd4ff, 0x1a1410, 1.1));
  const sun = new THREE.DirectionalLight(0xffffff, 1.6);
  sun.position.set(6, 12, 8);
  scene.add(sun);

  const grid = new THREE.GridHelper(60, 60, 0x33415c, 0x1d2637);
  scene.add(grid);

  const group = new THREE.Group();
  scene.add(group);

  const cylGeo = unitCylinder();
  const mats = {
    frame: new THREE.MeshStandardMaterial({ color: 0xff7000, roughness: 0.35, metalness: 0.4 }),
    dark: new THREE.MeshStandardMaterial({ color: 0x242a35, roughness: 0.5, metalness: 0.6 }),
    tire: new THREE.MeshStandardMaterial({ color: 0x11141a, roughness: 0.95 }),
    rim: new THREE.MeshStandardMaterial({ color: 0x8b93a5, roughness: 0.3, metalness: 0.85 }),
    shock: new THREE.MeshStandardMaterial({ color: 0xd8dee9, roughness: 0.25, metalness: 0.9 }),
  };

  const tubes = {};
  function tube(name, material, radius) {
    const mesh = new THREE.Mesh(cylGeo, material);
    mesh.userData.radius = radius;
    group.add(mesh);
    tubes[name] = mesh;
    return mesh;
  }

  const wheels = [];
  function wheel() {
    const w = new THREE.Group();
    const tire = new THREE.Mesh(new THREE.TorusGeometry(RIM_RADIUS_MM * MM, TIRE_TUBE_MM * MM, 16, 40), mats.tire);
    w.add(tire);
    const rim = new THREE.Mesh(new THREE.TorusGeometry(RIM_RADIUS_MM * MM, 0.018, 10, 40), mats.rim);
    w.add(rim);
    const hub = new THREE.Mesh(cylGeo, mats.rim);
    hub.scale.set(0.035, 0.09, 0.035);
    hub.rotation.x = Math.PI / 2;
    w.add(hub);
    for (let i = 0; i < 10; i++) {
      const spoke = new THREE.Mesh(cylGeo, mats.rim);
      spoke.scale.set(0.006, RIM_RADIUS_MM * MM, 0.006);
      spoke.rotation.z = (i / 10) * Math.PI * 2;
      spoke.position.set(Math.sin(spoke.rotation.z) * (RIM_RADIUS_MM * MM) * 0.5, Math.cos(spoke.rotation.z) * (RIM_RADIUS_MM * MM) * 0.5, 0);
      w.add(spoke);
    }
    group.add(w);
    wheels.push(w);
    return w;
  }
  wheel();
  wheel();

  const saddle = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.035, 0.11), mats.dark);
  group.add(saddle);
  const bar = new THREE.Mesh(cylGeo, mats.dark);
  bar.scale.set(0.016, 0.76, 0.016);
  bar.rotation.x = Math.PI / 2;
  group.add(bar);
  const crank = new THREE.Mesh(cylGeo, mats.dark);
  crank.scale.set(0.03, 0.3, 0.03);
  crank.rotation.x = Math.PI / 2;
  group.add(crank);

  tube("seatTube", mats.frame, 0.042);
  tube("topTube", mats.frame, 0.05);
  tube("downTube", mats.frame, 0.055);
  tube("headTube", mats.frame, 0.055);
  tube("forkL", mats.dark, 0.032);
  tube("forkR", mats.dark, 0.032);
  tube("seatstayL", mats.frame, 0.024);
  tube("seatstayR", mats.frame, 0.024);
  tube("chainstayL", mats.frame, 0.028);
  tube("chainstayR", mats.frame, 0.028);
  tube("shockBody", mats.shock, 0.03);

  function placeTube(mesh, ax, ay, az, bx, by, bz) {
    const a = new THREE.Vector3(ax * MM, ay * MM, az);
    const b = new THREE.Vector3(bx * MM, by * MM, bz);
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    mesh.position.copy(a).addScaledVector(dir, 0.5);
    mesh.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    const r = mesh.userData.radius;
    mesh.scale.set(r, len, r);
  }

  function update(liftMm) {
    const g = bike.geometrySizeL;
    const r = WHEEL_RADIUS_MM;
    const bbx = Math.sqrt(g.chainstayMm ** 2 - g.bbDropMm ** 2);
    const bb = [bbx, r - g.bbDropMm];

    const rearAxle = [0, r - liftMm];
    const frontAxle = [g.wheelbaseMm, r];

    const htDir = [Math.cos(deg(g.headAngleDeg)), -Math.sin(deg(g.headAngleDeg))];
    const htTop = [bb[0] + g.reachMm, bb[1] + g.stackMm];
    const htBottom = [htTop[0] + g.headTubeMm * htDir[0], htTop[1] + g.headTubeMm * htDir[1]];

    const saDir = [-Math.cos(deg(g.seatAngleDeg)), Math.sin(deg(g.seatAngleDeg))];
    const seatTop = [bb[0] + 430 * saDir[0], bb[1] + 430 * saDir[1]];
    const seatTubeMid = [bb[0] + 150 * saDir[0], bb[1] + 150 * saDir[1]];

    const ttRear = [bb[0] + 340 * saDir[0], bb[1] + 340 * saDir[1]];

    placeTube(tubes.headTube, htTop[0], htTop[1], 0, htBottom[0], htBottom[1], 0);
    placeTube(tubes.topTube, htTop[0], htTop[1], 0, ttRear[0], ttRear[1], 0);
    placeTube(tubes.downTube, htBottom[0], htBottom[1], 0, bb[0], bb[1], 0);
    placeTube(tubes.seatTube, bb[0], bb[1], 0, seatTop[0], seatTop[1], 0);
    placeTube(tubes.forkL, htBottom[0], htBottom[1], -FORK_LEG_Z, frontAxle[0], frontAxle[1], -FORK_LEG_Z);
    placeTube(tubes.forkR, htBottom[0], htBottom[1], FORK_LEG_Z, frontAxle[0], frontAxle[1], FORK_LEG_Z);
    placeTube(tubes.seatstayL, seatTubeMid[0], seatTubeMid[1], -STAY_Z_SEAT, rearAxle[0], rearAxle[1], -STAY_Z_SEAT);
    placeTube(tubes.seatstayR, seatTubeMid[0], seatTubeMid[1], STAY_Z_SEAT, rearAxle[0], rearAxle[1], STAY_Z_SEAT);
    placeTube(tubes.chainstayL, bb[0], bb[1], -STAY_Z_CHAIN, rearAxle[0], rearAxle[1], -STAY_Z_CHAIN);
    placeTube(tubes.chainstayR, bb[0], bb[1], STAY_Z_CHAIN, rearAxle[0], rearAxle[1], STAY_Z_CHAIN);

    const shockTop = [bb[0] + 90 * saDir[0], bb[1] + 90 * saDir[1]];
    const shockBottom = [bb[0] + 0.45 * (htBottom[0] - bb[0]), bb[1] + 0.45 * (htBottom[1] - bb[1])];
    placeTube(tubes.shockBody, shockBottom[0], shockBottom[1], 0, shockTop[0], shockTop[1], 0);

    wheels[0].position.set(rearAxle[0] * MM, rearAxle[1] * MM, 0);
    wheels[1].position.set(frontAxle[0] * MM, frontAxle[1] * MM, 0);

    saddle.position.set((seatTop[0] - 30) * MM, (seatTop[1] + 20) * MM, 0);
    bar.position.set(htTop[0] * MM, (htTop[1] + 60) * MM, 0);
    crank.position.set(bb[0] * MM, bb[1] * MM, 0);
  }

  update(0);

  function resize() {
    const w = container.clientWidth || 640;
    const h = container.clientHeight || 420;
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  }
  resize();
  window.addEventListener("resize", resize);

  let compress = false;
  const clock = new THREE.Clock();
  function animate() {
    requestAnimationFrame(animate);
    const t = clock.getElapsedTime();
    const maxLift = bike.travel.rearMm * 0.75;
    update(compress ? (0.5 - 0.5 * Math.cos(t * 2.2)) * maxLift : 0);
    controls.update();
    renderer.render(scene, camera);
  }
  animate();

  return {
    setCompress(v) {
      compress = v;
    },
  };
}
