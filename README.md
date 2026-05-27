# 文字火焰｜全息祈福互动

一个基于 Express、WebSocket、SQLite 与 Three.js 的互动祈福页面。观众输入祝福后，文字会自动转为繁体，并以竖版形式沿动态火焰轨迹升起。

## 功能

- Three.js 动态真实感火焰与火星爆发
- 祝福文字自动繁体化
- 竖版长文本 Three.js 文字渲染
- 纸质书信质感输入区
- WebSocket 实时同步展示端
- SQLite 本地沉淀参与数据

## 本地运行

```bash
npm install
npm start
```

默认访问：

```text
http://127.0.0.1:3000/
```

## 测试

```bash
npm test
```

