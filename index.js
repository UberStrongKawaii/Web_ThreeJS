import * as THREE from 'three'
import { scene, renderer } from "./src/scripts/scene"
import { camera, orbitControl } from "./src/scripts/camera"
import "./src/scripts/light"

const plane = new THREE.BoxGeometry(25, 25, 25);
const material = new THREE.MeshStandardMaterial({ color: 0xffffff, side: THREE.DoubleSide });
const planeGeo = new THREE.Mesh(plane, material);
plane.rotateX(Math.PI / 2);
scene.add(planeGeo);


function mainAnim() {
    orbitControl.update();
    renderer.render(scene, camera);
};

renderer.setAnimationLoop(mainAnim);