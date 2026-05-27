# 源码分析记录

## main.zip

- 形态：Node.js / Express / WebSocket / SQLite 静态互动端。
- 入口：`server.js`，默认监听 `0.0.0.0:3000`。
- 手机端页面：`public/index.html` + `public/style.css` + `public/app.js`。
- 数据：`database.sqlite` 内的 `fire_messages` 表保存祝福文本、来源 IP、创建时间。
- 通信：浏览器向同源 WebSocket 发送 `{ type: "new_fire", text, timestamp }`；服务端写库后向其它客户端广播。
- 导出：`/export` 下载 Excel 数据。

## 交付.zip

- 形态：Unity 2022.3.50f1c1 项目，全息文字火焰展示端。
- 核心场景：`Assets/TextFlame_Hologram.unity` 以及若干备份场景。
- 核心脚本：
  - `Assets/Script/WebSocketManager.cs`：连接 `ws://127.0.0.1:3000` 并接收 `new_fire`。
  - `Assets/Script/FlameAppManager.cs`：累积互动次数，达到阈值后触发 Burst / Dissipate / Silent / Gather 状态流水线。
  - `Assets/Script/HologramStateManager.cs`：管理待机、互动、高潮消散、静默、聚合五态。
  - `Assets/Script/HologramTextNode.cs`：将输入文字拆成单字并贴合样条曲线排布。
  - `Assets/Script/HologramSplineLine.cs`：绘制并同步曲线线条。

## 重构方向

- 保留 `new_fire` 协议，确保 Unity 端无需改动即可继续联动。
- 手机端从“普通白底输入页”重构为“沉浸式展览控制器”：全屏海报式首屏、中式明朝字体、低干扰输入、明确连接状态和参与人数。
- 增加预览友好能力：本地无需 Unity 也能看到弹幕/状态反馈；输入仍会通过 WebSocket 写入 SQLite 并广播给 Unity。

## 2026-05-27 Three.js 可视化重构

- 手机端主视觉从静态 `center-img.png` 改为 `#flameCanvas` 动态舞台。
- `public/app.js` 新增 `ThreeFlameStage`：优先尝试动态加载 `/vendor/three/three.module.js`，可用时使用 Three.js 粒子 Shader、`CatmullRomCurve3` 样条线和文字精灵；不可用时使用同一 canvas 的 2D 动态火焰 fallback，确保本地浏览器仍然有可动交互。
- 点燃交互现在会触发火焰增强、火星爆发、祝福文字沿轨迹浮现，同时保留原 WebSocket `new_fire` 协议供 Unity 端接收。
