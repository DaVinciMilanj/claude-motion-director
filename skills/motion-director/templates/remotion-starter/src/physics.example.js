// cannon-es physics, pre-simulated at a fixed step so every frame is reproducible.
// World units are screen pixels with y flipped (physics y up = -screen y).
import * as CANNON from 'cannon-es';
import { mkRng } from './lib.jsx';

const FPS = 30, DT = 1 / 240;

function record(world, bodies, t0, t1, preStep) {
  const frames = [];
  let t = t0, nextRec = t0;
  while (t <= t1 + 1e-9) {
    if (t >= nextRec - 1e-9) { frames.push(bodies.map((b) => ({ x: b.position.x, y: -b.position.y, a: -2 * Math.atan2(b.quaternion.z, b.quaternion.w) * 180 / Math.PI }))); nextRec += 1 / FPS; }
    if (preStep) preStep(t);
    world.step(DT);
    t += DT;
  }
  return (time) => frames[Math.max(0, Math.min(frames.length - 1, Math.round((time - t0) * FPS)))];
}

/* Tiles falling off the cracked pool wall (scene 3). */
export const TILE = 26;
export const TILE_FLOOR_Y = 1180;
export const tileStarts = (() => {
  const a = [];
  for (let y = 884; y <= 1064; y += 30) a.push({ x: 235, y, t: 0 });
  [300, 360, 420].forEach((x) => a.push({ x, y: 1167, t: 0, floor: true }));
  const r = mkRng(8);
  a.forEach((p, i) => { p.t = 17.85 + i * 0.085 + r() * 0.04; });
  return a;
})();
export const tilePose = (() => {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -2600, 0) });
  world.defaultContactMaterial.friction = 0.35;
  world.defaultContactMaterial.restitution = 0.28;
  const floor = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
  floor.quaternion.setFromEuler(-Math.PI / 2, 0, 0); floor.position.set(0, -TILE_FLOOR_Y, 0); world.addBody(floor);
  const wallL = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
  wallL.quaternion.setFromEuler(0, Math.PI / 2, 0); wallL.position.set(221, 0, 0); world.addBody(wallL);
  const wallR = new CANNON.Body({ mass: 0, shape: new CANNON.Plane() });
  wallR.quaternion.setFromEuler(0, -Math.PI / 2, 0); wallR.position.set(859, 0, 0); world.addBody(wallR);
  const r = mkRng(19);
  const bodies = tileStarts.map((s) => {
    const b = new CANNON.Body({ mass: 1, shape: new CANNON.Box(new CANNON.Vec3(TILE / 2, TILE / 2, 20)), type: CANNON.Body.STATIC });
    b.position.set(s.x, -s.y, 0);
    b.linearFactor.set(1, 1, 0); b.angularFactor.set(0, 0, 1);
    b.__rel = s.t; b.__floor = !!s.floor; b.__v = [180 + r() * 260, 120 + r() * 160, (r() - 0.5) * 14];
    world.addBody(b);
    return b;
  });
  return record(world, bodies, 17.7, 19.6, (t) => {
    bodies.forEach((b) => {
      if (b.type === CANNON.Body.STATIC && t >= b.__rel) {
        b.type = CANNON.Body.DYNAMIC; b.mass = 1; b.updateMassProperties();
        b.velocity.set(b.__v[0] * (b.__floor ? 0.4 : 1), b.__floor ? 520 : b.__v[1], 0);
        b.angularVelocity.set(0, 0, b.__v[2]);
        b.wakeUp();
      }
    });
  });
})();

/* Anti-freeze floats dropped into water with a simple buoyancy model (scene 5 card). */
export const FLOAT_W = 54, FLOAT_H = 132, WATER_Y = 650;
export const floatStarts = [{ x: 230, t: 28.05 }, { x: 380, t: 28.35 }, { x: 530, t: 28.65 }];
export const floatPose = (() => {
  const world = new CANNON.World({ gravity: new CANNON.Vec3(0, -2400, 0) });
  const r = mkRng(31);
  const bodies = floatStarts.map((s) => {
    const b = new CANNON.Body({ mass: 1, shape: new CANNON.Box(new CANNON.Vec3(FLOAT_W / 2, FLOAT_H / 2, 20)), type: CANNON.Body.STATIC, linearDamping: 0.05, angularDamping: 0.4 });
    b.position.set(s.x, -(WATER_Y - 470), 0);
    b.quaternion.setFromEuler(0, 0, (r() - 0.5) * 0.5);
    b.linearFactor.set(1, 1, 0); b.angularFactor.set(0, 0, 1);
    b.__rel = s.t - 0.45;
    world.addBody(b);
    return b;
  });
  return record(world, bodies, 27.5, 30.6, (t) => {
    bodies.forEach((b) => {
      if (b.type === CANNON.Body.STATIC && t >= b.__rel) { b.type = CANNON.Body.DYNAMIC; b.mass = 1; b.updateMassProperties(); b.wakeUp(); }
      if (b.type !== CANNON.Body.DYNAMIC) return;
      const bottom = -b.position.y + FLOAT_H / 2;
      const sub = Math.max(0, Math.min(FLOAT_H, bottom - WATER_Y)) / FLOAT_H;
      if (sub > 0) {
        b.applyForce(new CANNON.Vec3(0, 2400 * 2.0 * sub, 0));
        b.velocity.y *= 1 - 9 * DT * sub; b.velocity.x *= 1 - 3 * DT;
        b.angularVelocity.z *= 1 - 5 * DT;
        // righting torque keeps the float upright like a weighted bottle
        const ang = 2 * Math.atan2(b.quaternion.z, b.quaternion.w);
        b.torque.z += -ang * 60000 * sub;
      }
    });
  });
})();
