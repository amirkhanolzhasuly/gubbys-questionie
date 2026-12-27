// Renders the 3D Gubby: a spinning one for [data-gubby3d] slots, and still sprites for the game modes.
// If WebGL or the CDN is unavailable, the flat pictures stay in place.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, preserveDrawingBuffer: true });
renderer.setSize(480, 480, false);
const scene = new THREE.Scene();
scene.add(new THREE.HemisphereLight(0xffffff, 0x8a857a, 2.4));
const sun = new THREE.DirectionalLight(0xffffff, 1.4);
sun.position.set(2, 3, 4);
scene.add(sun);
const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
camera.position.set(0, 0.35, 4.2);
camera.lookAt(0, 0, 0);

new GLTFLoader().load('assets/gubby.glb', ({ scene: model }) => {
  const box = new THREE.Box3().setFromObject(model);
  const size = box.getSize(new THREE.Vector3());
  model.position.sub(box.getCenter(new THREE.Vector3()));
  const pivot = new THREE.Group();
  pivot.add(model);
  pivot.scale.setScalar(1.8 / Math.max(size.x, size.y, size.z));
  scene.add(pivot);

  const shot = (angle) => {
    pivot.rotation.y = angle;
    renderer.render(scene, camera);
    return renderer.domElement.toDataURL('image/png');
  };
  const materials = [];
  model.traverse((o) => o.isMesh && materials.push(o.material));

  const sprites = { front: shot(0), side: shot(Math.PI / 2) };
  materials.forEach((m) => m.color.set(0x8fbf6a));
  sprites.zombie = shot(0);
  materials.forEach((m) => m.color.set(0xffffff));

  window.gubbySprites = sprites;
  document.dispatchEvent(new Event('gubbyready'));

  const spin = (time) => {
    requestAnimationFrame(spin);
    const slot = document.querySelector('[data-gubby3d]');
    if (!slot) return;
    let canvas = slot.querySelector('canvas');
    if (!canvas) {
      canvas = document.createElement('canvas');
      canvas.width = canvas.height = 480;
      slot.replaceChildren(canvas);
    }
    pivot.rotation.y = Math.sin(time / 1800) * 1.1;
    renderer.render(scene, camera);
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, 480, 480);
    ctx.drawImage(renderer.domElement, 0, 0);
  };
  requestAnimationFrame(spin);
});
