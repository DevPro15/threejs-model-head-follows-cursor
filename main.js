import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader";

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
renderer.setClearColor(0xffffff);

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(
  45,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

camera.position.set(0, 1, 2.5);
camera.lookAt(scene.position);

const light = new THREE.DirectionalLight(0xffffff, 10);
scene.add(light);
light.position.y = 20;
light.position.z = 20;

const aLight = new THREE.AmbientLight(0xffffff, 1);
scene.add(aLight);

let head;

const intersectionPoint = new THREE.Vector3();
const planeNormal = new THREE.Vector3();
const plane = new THREE.Plane();
const mousePosition = new THREE.Vector2();
const raycaster = new THREE.Raycaster();

window.addEventListener("mousemove", function (e) {
  mousePosition.x = (e.clientX / this.window.innerWidth) * 2 - 1;
  mousePosition.y = -(e.clientY / this.window.innerHeight) * 2 + 1;
  planeNormal.copy(camera.position).normalize();
  plane.setFromNormalAndCoplanarPoint(planeNormal, scene.position);
  raycaster.setFromCamera(mousePosition, camera);
  raycaster.ray.intersectPlane(plane, intersectionPoint);

  if (head) head.lookAt(intersectionPoint.x, intersectionPoint.y, 2);
});

const loader = new GLTFLoader();
loader.load("/character_male_sci-fi.glb", function (glb) {
  const model = glb.scene;
  scene.add(model);
  model.position.y -= 1;

  head = model.getObjectByName("Head_3");
});

// loader.load("/character_male_sci-fi.glb", function (glb) {
//   const model = glb.scene;
//   scene.add(model);
//   model.position.y -= 1;
// });

function animate(time) {
  renderer.render(scene, camera);
}
renderer.setAnimationLoop(animate);

window.addEventListener("resize", function () {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
