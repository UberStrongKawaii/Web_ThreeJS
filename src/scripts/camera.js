import * as THREE from 'three'

let fieldOfView = 75;
const farView = 1000;
const nearView = 0.1;
const mon = window.innerWidth / window.innerHeight;

export const camera = new THREE.PerspectiveCamera(fieldOfView, mon, nearView, farView);
