# fuli-avatar

纯本地、零依赖的确定性**无描边扁平 Q 版（`2+4-A`）** SVG 头像生成器。全部由柔和纯色曲块层叠而成，内置**人类伙伴 + 7 类机器人机体**、**一键赛博朋克义体开关**、**一键原生 SVG 呼吸眨眼动效开关**、**访问 IP / 国家码人群比例自动适配**以及**确定性稀有彩蛋**。

## 快速使用

```js
import { createAvatar, getTraits, nameFor, regionForCountry } from './dist/avatar.js';

const svg = createAvatar('agent-001', {
  size: 256,          // 16–4096，默认 256
  region: 'CN',       // 支持国家码 ('CN' | 'US' | 'JP' | 'ES' | 'NG' ...) 或预设 ID ('east-asia' | 'global' ...)
  cyberpunk: false,   // 赛博朋克开关：霓虹暗夜色板 + 发光虹膜环 + 义体模组 + 更高仿生/机甲占比
  activity: 'idle',   // 动作：idle | working | thinking | idea | celebrate | help | resting
  rest: 'coffee',     // 休息方式（人类）：sleep | coffee；机器人固定为充电
  animated: true,     // 动效开关：纯 SVG 内置呼吸悬浮、自然眨眼与霓虹脉冲（导出单文件 SVG 同样生效）
  allowEggs: true,    // 是否启用稀有彩蛋（默认 true）
  transparent: false, // 透明背景
  rounded: true,      // 圆角卡片
  traits: {},         // 可选：覆盖单个特征索引（form / hair / cyber / egg ...）
});
const name = nameFor('agent-001', { region: 'CN' });
```

## 特征与概率梯度一览

- **8 种角色机体 (`form`)**：`人类伙伴`（日常模式占 ~96.5%），以及 7 款稀有同画风机器人：`星航悬浮机` (`fuli-bot`)、`复古街机宝` (`fuli-tv`)、`赛博仿生人` (`fuli-android`)、`机甲守卫号` (`fuli-mecha`)、`猫耳伴侣机` (`fuli-neko`)、`独眼探索机` (`fuli-rover`)、`双筒侦察机` (`fuli-walle`)；开启 `cyberpunk: true` 时机器人与仿生人占比提升至 ~34%
- **7 种状态（`activity`）**。人类和仿生人工作时双手交替敲键，思考时一手托肘、一手扶腮，有灵感时竖起食指，庆祝时一拳举起、另一拳收回胸前，求助时抬肩屈肘、张掌挥手。人类休息时按 seed 选择睡觉或双手捧杯小啜，也可传入 `rest: 'sleep'` 或 `rest: 'coffee'`。机器人和仿生人休息时充电。关闭动效后，各状态仍有对应的静态造型。
- **动效节奏按 seed 错开**：呼吸周期、幅度、眨眼间隔（偶尔连眨两下）与起始相位都由 seed 决定，一墙头像不会整齐划一地同步摆动
- **机器人各有剪影与表情语言**：服务机是悬浮蛋形头 + 黑玻璃面罩 + 无嘴 EVE 式光眼；显示器是 3/4 侧 CRT + 一折一直的兔耳天线 + 像素表情；仿生人保留人脸，加面板接缝、机械耳盖与随情绪变色的状态光环；机甲是多面头盔 + V 字天线 + 双目护镜 + 面甲；猫耳机是麻薯头 + 一只耷拉会抖的耳朵 + LED 胶囊猫眼与 ω 嘴；探索机是带提手的球形头 + 偏心单镜头 + 上下眼睑快门。情绪取自 `eyes` / `mouth` 特征（9 种：平静、好奇、害羞、开心、眨眼、困倦、兴奋、专注、惊讶），动效开启时还会左右张望、抖耳或摆天线
- **赛博朋克义体**（`cyberpunk` 和 `cyber`）。可选霓虹面纹、神经接口、光学扫描仪、全息光环和浮游无人机，搭配 8 组霓虹暗夜背景。
- **原生 SVG 动效开关 (`animated`)**：无需任何 JS 运行时，纯 CSS Keyframes 实现轻柔呼吸浮动、微摆头、自然眨眼与核心/霓虹脉冲，支持 `prefers-reduced-motion`
- **访问地 IP / 地区人群比例 (`region`)**：内置 `global`、`east-asia`、`europe-na`、`latam-med`、`south-asia-mena`、`africa` 6 套肤色、发色、瞳色与姓名分布预设
- **装扮库**含 20 款发型、12 种发色（日常模式自然发色约占 96%）、8 款眼型、7 款嘴型、14 款服装与机能外套、12 款配饰和 6 款稀有彩蛋装扮。

## 开发与构建

```bash
npm run build   # 从 src/ 构建 dist/avatar.js 与 dist/fuli-avatar.browser.js
npm test        # 运行全套单元测试与 UI 契约测试
```
