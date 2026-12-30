import { scene, renderer } from "./src/scripts/scene"
import { camera } from "./src/scripts/camera"



function anim() {
    requestAnimationFrame(anim);
    renderer.render(scene, camera);
};

anim();
