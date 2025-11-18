import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

// export class CameraController {

//     constructor(canvas, onCameraUpdate) {
//         this.canvas = canvas;
//         this.onCameraUpdate = onCameraUpdate;

//         this.scene = new THREE.Scene();

//         this.camera = new THREE.PerspectiveCamera(
//             60,
//             canvas.clientWidth / canvas.clientHeight,
//             0.01,
//             1000
//         );
//         this.camera.position.set(0, 0, 3);

//         this.renderer = new THREE.WebGLRenderer({
//             canvas: canvas,
//             alpha: true,
//             antialias: true,
//         });

//         this.controls = new OrbitControls(this.camera, canvas);
//         this.controls.enableDamping = true;

//         this.controls.addEventListener("change", () => this.updateCamera());

//         this.updateCamera();
//         this.animate();
//     }

//     animate() {
//         requestAnimationFrame(() => this.animate());
//         this.controls.update();
//     }

//     updateCamera() {
//         // 计算 RT + 内参，同我们之前写的一样
//         this.camera.updateMatrixWorld(true);

//         let mat = this.camera.matrixWorld.clone();
//         let R = mat.extractRotation(new THREE.Matrix4());
//         let T = new THREE.Vector3().setFromMatrixPosition(mat);

//         const R_arr = [
//             R.elements[0], R.elements[1], R.elements[2],
//             R.elements[4], R.elements[5], R.elements[6],
//             R.elements[8], R.elements[9], R.elements[10],
//         ];

//         const T_arr = [T.x, T.y, T.z];

//         const fov = this.camera.fov * Math.PI / 180;
//         const h = this.canvas.clientHeight;
//         const w = this.canvas.clientWidth;

//         const fy = 0.5 * h / Math.tan(fov / 2);
//         const fx = fy * this.camera.aspect;

//         const cx = w / 2;
//         const cy = h / 2;

//         this.onCameraUpdate &&
//             this.onCameraUpdate({
//                 R: R_arr,
//                 T: T_arr,
//                 fx, fy, cx, cy,
//             });
//     }
// }

export function extractCameraParams(camera) {
    camera.updateMatrixWorld(true);

    const R = camera.matrixWorld.elements.slice(0, 9);
    const T = camera.position.toArray();

    return { R, T };
}
