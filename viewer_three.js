import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";

export let texture = null;
export let threeCamera = null;      // Three.js 相机
export let controls = null;
export let scene = null;
export let renderer = null;

export function initThreeJS() {
    const canvas = document.getElementById("three-canvas");

    renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        preserveDrawingBuffer: true
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);

    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x222222);

    // ========= 默认相机 =========
    // Instant4D 训练空间非常小，T~1e-3，所以 Three.js 也要设近近平面
    threeCamera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.0001,       // 超小近剪裁面
        10
    );
    threeCamera.position.set(0, 0, 0.002); // 初始放小一点

    // ========= 轨道控制器 =========
    controls = new OrbitControls(threeCamera, renderer.domElement);
    controls.enablePan = true;
    controls.enableZoom = true;
    controls.zoomSpeed = 1.0;
    controls.rotateSpeed = 0.8;

    // ========= 接受纹理渲染的平面 =========
    const geometry = new THREE.PlaneGeometry(1.6, 0.9);
    texture = new THREE.Texture();
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;

    const material = new THREE.MeshBasicMaterial({ map: texture });
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    // ========= 渲染循环 =========
    function animate() {
        requestAnimationFrame(animate);
        controls.update();
        renderer.render(scene, threeCamera);
    }
    animate();

    return { scene, threeCamera, controls, renderer };
}