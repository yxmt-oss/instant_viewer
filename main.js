import { initThreeJS } from "./viewer_three.js";
import { startViewer } from "./viewer.js";

// 初始化 Three.js（一定要优先）
initThreeJS();

// 启动 WebSocket + 纹理更新
startViewer();
