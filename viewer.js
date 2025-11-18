// viewer.js
import { texture, threeCamera } from "./viewer_three.js";
import * as THREE from "three";

export function startViewer() {

    const STATUS = document.getElementById("ws-status");
    const TIME_SLIDER = document.getElementById("time-slider");
    const FPS_DOM = document.getElementById("fps-counter");
    const BTN_PLAY = document.getElementById("btn-play");
    const BTN_PAUSE = document.getElementById("btn-pause");

    const WS_ADDR = "ws://10.20.17.223:6121";
    const ws = new WebSocket(WS_ADDR);
    ws.binaryType = "arraybuffer";

    let connected = false;
    let lastFrameTime = performance.now();
    let send_interval_ms = 50;   // WebSocket 发送：20 FPS
    let last_send_ts = 0;

    // 播放 4D 动画
    let playing4D = true;
    function autoUpdateTimestamp() {
        if (playing4D) {
            TIME_SLIDER.value = (parseFloat(TIME_SLIDER.value) + 0.001) % 1.0;
        }
        requestAnimationFrame(autoUpdateTimestamp);
    }
    autoUpdateTimestamp();


    // ========= WebSocket 回调 =========
    ws.onopen = () => {
        connected = true;
        STATUS.innerText = "Connected";
    };

    ws.onclose = () => { connected = false; STATUS.innerText = "Disconnected"; };
    ws.onerror = () => STATUS.innerText = "Error";


    ws.onmessage = (event) => {
        const blob = new Blob([new Uint8Array(event.data)], { type: "image/jpeg" });
        const img = new Image();
        img.onload = () => {
            texture.image = img;
            texture.needsUpdate = true;

            // ==== FPS 计算 ====
            const now = performance.now();
            const dt = now - lastFrameTime;
            lastFrameTime = now;
            const fps = (1000 / dt).toFixed(1);
            FPS_DOM.innerText = `${fps} FPS`;
        };
        img.src = URL.createObjectURL(blob);
    };


    // ========= 从 Three.js 相机提取 R,T =========
    function extractCameraPose() {
        const pos = new THREE.Vector3();
        threeCamera.getWorldPosition(pos);

        const T = [pos.x, pos.y, pos.z];

        const m = new THREE.Matrix4();
        m.extractRotation(threeCamera.matrixWorld);

        const e = m.elements;
        const R = [
            e[0], e[4], e[8],
            e[1], e[5], e[9],
            e[2], e[6], e[10]
        ];

        return { R, T };
    }


    // ========= 发送到后端 =========
    function sendCameraPacket() {
        if (!connected) return;

        const now = performance.now();
        if (now - last_send_ts < send_interval_ms) return;  // 限制 20 FPS 发送
        last_send_ts = now;

        const { R, T } = extractCameraPose();

        ws.send(JSON.stringify({
            type: "camera",
            fx: 1042.78,
            fy: 1042.78,
            cx: 241.33,
            cy: 362.0,
            R: R,
            T: T,
            timestamp: parseFloat(TIME_SLIDER.value)
        }));
    }

    // ========= 每帧调用 =========
    function renderLoop() {
        requestAnimationFrame(renderLoop);
        sendCameraPacket();
    }
    renderLoop();


    // ========= 按钮绑定 =========
    BTN_PLAY.onclick = () => { playing4D = true; };
    BTN_PAUSE.onclick = () => { playing4D = false; };
}
