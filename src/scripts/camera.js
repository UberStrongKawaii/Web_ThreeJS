import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/Addons.js';
import { renderer } from "./scene"



const fieldOfView = 75;
const farView = 1000;
const nearView = 0.1;
const mon = window.innerWidth / window.innerHeight;

export const camera = new THREE.PerspectiveCamera(fieldOfView, mon, nearView, farView);
camera.position.z = 150;
camera.position.x = 150;
camera.position.y = 150;

export const orbitControl = new OrbitControls(camera, renderer.domElement);
orbitControl.enableDamping = true;
orbitControl.dampingFactor = 0.1;
orbitControl.maxDistance = 150;
orbitControl.minDistance = 50;
orbitControl.maxTargetRadius = 50;
orbitControl.rotateSpeed = 0.75;


