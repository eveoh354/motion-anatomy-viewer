# 人体动作解剖观察

一个纯前端的人体动作解剖观察网页原型。

当前仓库已经完成 Phase 0 脚手架：

- Vite + React + TypeScript 基础工程
- React Three Fiber 3D 主舞台
- 摄像头面板开关与视频接入
- 动作演示切换与结构高亮
- 悬浮查看结构名称与说明

## 本地启动

```bash
npm install
npm run dev
```

## 当前结构

- `PRODUCT.md`：原始产品笔记
- `PROJECT_PLAN.md`：整理后的完整项目蓝图
- `MODEL_ATTRIBUTION.md`：当前人体模型资源与许可说明
- `src/components`：页面模块
- `src/features/anatomy-viewer`：3D 查看器与高亮逻辑
- `src/features/motion-detection`：动作识别占位接口
- `src/features/knowledge-base`：中文结构与动作内容

## 下一步建议

1. 接入 MediaPipe Pose Landmarker。
2. 把演示动作切换替换为真实姿态识别结果。
3. 引入更规范的人体结构模型资源并建立节点映射。

## 当前模型来源

当前骨骼模型来自 Open3DModel / AnatomyTOOL，采用 `CC BY-SA 4.0` 许可。
详见 `MODEL_ATTRIBUTION.md`。
