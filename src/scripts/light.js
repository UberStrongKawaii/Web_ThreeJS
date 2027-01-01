import * as THREE from 'three';
import { SunLight } from 'three/examples/jsm/lights/SunLight.js';
import { Sky } from 'three/addons/objects/Sky.js';
import { scene } from './scene.js';


const ambLight = new THREE.AmbientLight('#a0a0a0', 1);

const sun = new THREE.DirectionalLight(0xffffff, 1);
sun.position.set(10, 20, 10);
sun.castShadow = true;

const params = {
    showCascades: false,
    far: 1000,
    resolution: 2048,
    azimuth: 130,
    elevation: 50
};

const sunLight = new SunLight();

sunLight.position.setFromSphericalCoords(
    1,
    THREE.MathUtils.degToRad(90 - params.elevation),
    THREE.MathUtils.degToRad(params.azimuth)
);

const sky = new Sky();
sky.scale.setScalar(9000);
const skyMat = sky.material.uniforms;

//skyMat["cloudCoverage"].value = 0.3;
skyMat.mieCoefficient.value = 0.0075;
skyMat.rayleigh.value = 0.75; 
skyMat.showSunDisc.value = false;

// Передаём положение солнца в небо
skyMat.sunPosition.value.copy(sunLight.position);

sunLight.castShadow = true;
sunLight.shadow.camera.far = params.far;
sunLight.shadow.mapSize.setScalar(params.resolution);
sunLight.shadow.normalBias = 0.05;


scene.add(sun);
scene.add(ambLight);
scene.add(sky);
scene.add(sunLight);