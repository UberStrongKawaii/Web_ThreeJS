import * as THREE from 'three'

export const scene = new THREE.Scene();
export const renderer = new THREE.WebGLRenderer();
scene.background = new THREE.Color('#666666');


renderer.setSize(window.innerWidth, window.innerHeight);
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.shadowMap.enabled = true;
renderer.toneMappingExposure = 1;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.outputColorSpace = THREE.SRGBColorSpace;

document.body.appendChild(renderer.domElement);