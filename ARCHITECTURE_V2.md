# ORACLE · 殷契 (Anyang Cipher) v2.0 完整系统架构蓝图

> **设计对标**：《每日故宫》（9:16 竖屏留白、镂空日历、隐喻式悬空导航） × `100yearsmonet.com` / Awwwards（烟火溶散转场、星砂物理涟漪、视差景深轨道、考古烛光窥镜、空间 Web Audio 声景） × **Muse 视频氛围层** × **Remotion + GIF 代码动态书页**。

---

## 1. 工程目录与模块架构

```text
d:\安阳APP设计\
├── public\
│   ├── assets\
│   │   ├── tortoise-plastron.jpg       # 龟腹甲暗金微距底图（已生成）
│   │   └── anyang-yinxu-map.jpg        # 安阳殷墟与洹河暗金地形图（已生成）
│   ├── videos\                         # 【用户手动投放 Muse.ai 生成的 MP4 视频】
│   │   ├── README.txt                  # 投放规范说明
│   │   ├── daily-cover.mp4             # 槽位 1：每日殷契镂空日历透视视频
│   │   ├── pyromancy-ember.mp4         # 槽位 2：灼骨占卜暗场炭火余烬循环
│   │   ├── scroll-ink.mp4              # 槽位 3：象形画卷流金墨雾底衬
│   │   └── anyang-hero.mp4             # 槽位 4（可选）：安阳殷墟水墨视差视频
│   ├── data\
│   │   └── oracleCorpus.json           # 1,203 条考证甲骨矢量 SVG + 殷契文渊/小学堂信源
│   ├── rubbings\                       # 546 张真实甲骨原拓/摹本对照图
│   └── manifest.json                   # PWA 离线/桌面安装配置
│
├── src\
│   ├── types\oracle.ts                 # 全局强类型定义（Glyph / Concept / Intent / ScrollTimeline）
│   ├── data\
│   │   ├── i18n.ts                     # 6 语种界面字典 (EN / ZH / FR / DE / ES / JA)
│   │   ├── semanticHub.ts              # 星型语义枢纽、欧美姓名词根、透明重组词库、殷墟站点
│   │   ├── dailyCurated.ts             # 【新增】每日一字轮播馆藏库（30+ 安阳真迹 + 干支纪日算法）
│   │   └── zhouyi.ts                   # 完整 64 卦矩阵 + 梅花易数起卦 + 商代四段式卜辞模板
│   │
│   ├── utils\
│   │   ├── oracleEngine.ts             # 零幻觉姓名/短语/汉字转译引擎
│   │   ├── geoAndIntent.ts             # 【新增】全球任意城市地理编码 + 天气缓存 + 自由提问意图路由
│   │   ├── audioAndExport.ts           # 【升级】空间声景合成器（环境钵音/炭火/裂骨/落印）+ 海报导出
│   │   └── gifExporter.ts              # 【新增】基于 gifenc 的纯前端逐帧 GIF 动图生成器
│   │
│   ├── remotion\
│   │   └── OracleScrollComposition.tsx # 【新增】Remotion 180帧代码微电影：原句淡出 → 金砂消散 → 甲骨逐笔显影 → 落印
│   │
│   ├── components\
│   │   ├── MobileVitrineShell.tsx      # 【新增】9:16 掌上博物馆展柜容器 + 极简悬浮底栏 + 烟雾溶散切屏
│   │   ├── AtmosphereCanvas.tsx        # 【新增】全屏交互星砂/余烬场（光标推开物理涟漪 + 实时天气色温）
│   │   ├── ArchaeologyCursor.tsx       # 【新增】桌面端考古烛光/双环窥镜光标
│   │   ├── AmbientVideoLayer.tsx       # 【新增】Muse 视频智能挂载组件（存在即播 MP4，缺失则平滑降级）
│   │   ├── OracleGlyphSvg.tsx          # 【升级】支持 stroke-dashoffset 逐笔刀刻显影动画与四维演化
│   │   ├── DailyOracleStage.tsx        # 【新增】屏 1：每日殷契镂空日历封面 → 掀开真迹 + 殷墟视差轨道
│   │   ├── DecoderStage.tsx            # 【重塑】屏 2：留白风名章译义台 + 烛光探照灯看拓片
│   │   ├── PyromancyStage.tsx          # 【重塑】屏 3：自由城市/自由问卜 + 全屏暗场龟甲灼烧仪式
│   │   └── ScrollJournalStage.tsx      # 【重塑】屏 4：Remotion 播放器实时预览 + 一键导出 GIF 动图 / 海报
│   │
│   └── App.tsx                         # 轻量化根调度与声景/定位/语种状态中心
│
├── .github\workflows\build-apk.yml     # GitHub Actions 云端一键编译 Android APK（已就绪）
└── ARCHITECTURE_V2.md                  # 本架构说明书
```

---

## 2. 视觉壳层与《每日故宫》× Awwwards 交互机制

### 2.1 9:16 掌上展柜与“大留白”约束
* **桌面端**：视口外围为纯深渊黑曜石留白（`#070709`），中央悬浮 `430px × 860px`（`aspect-[9/19]` 响应式限高）黑金展柜，带极细青铜金内框（`rgba(200,162,90,0.22)`）。
* **移动端**：自动撑满 `100vw × 100dvh` 全屏无边框原生 App 体验，配合 `env(safe-area-inset-*)`。
* **极简导航**：
  * **顶部浮标**（仅占 44px 透明悬浮层）：左侧极小印章态 `ORACLE · 殷契`，右侧 3 枚极简微按钮：`[城市]` `[语种]` `[声景开关]`。
  * **底部悬空栏**（无实心黑条，仅微弱底衬渐隐）：4 枚古铜金线描图标（`日 · 今日殷契` / `印 · 名章` / `卜 · 问兆` / `册 · 画卷`），选中态以微弱琥珀金光晕提示。

### 2.2 `100yearsmonet.com` 核心交互迁移矩阵
| 灵感来源 | 本项目对应实现 | 技术落地方式（轻量 60fps） |
| :--- | :--- | :--- |
| **Monet 100 白内障溶散转场** | **“烟火拂尘 · 凝金显影”切屏** | Motion `AnimatePresence` + `filter: blur(12px) brightness(1.2)` + 琥珀金雾渐隐切入，消除生硬跳转感。 |
| **Monet 100 交互水波与睡莲避让** | **全屏“洹河星砂池”背景** | `AtmosphereCanvas.tsx` 维持 70–110 个微粒（金砂/星尘/雨丝）；指针移动产生径向速度场推开微粒，点击激发青铜波纹。 |
| **Monet 100 单轨景深巡游** | **每日殷契 × 殷墟视差轨道** | 在「今日殷契」详情下滑浏览时，触发背景 `anyang-yinxu-map` 慢速视差、中景拓片焦点缩放、前景星砂加速。 |
| **Awwwards 博物馆语义光标** | **“考古烛光窥镜”** | 桌面端自定义双环细金光标；悬停甲骨 SVG / 拓片时切换为 `radial-gradient` 暖光探照灯，揭示隐藏刻痕与 `INSPECT` 提示。 |
| **Spatial Web Audio 空间声景** | **金石礼乐微声场** | 可开关的低频青铜钵共振（Web Audio 正弦泛音）+ 过滤白噪洹河风声 + 刻字/灼烧/骨裂/盖印瞬间瞬态音效。 |

---

## 3. 核心业务数据流与自由度升级

### 3.1 全球任意城市定位与天气防限流流水线 (`geoAndIntent.ts`)
```text
[用户操作]
  ├─ 输入任意城市名 (如 "Reykjavik", "洛阳", "Kyoto")
  │    └─▶ 防抖 400ms → Open-Meteo Geocoding API (https://geocoding-api.open-meteo.com/v1/search?name=...&count=5)
  │          └─▶ 命中后返回候选列表 { name, country, lat, lng }
  └─ 点击 "GPS 定位"
       └─▶ navigator.geolocation → 反查/显示坐标 + 城市标签
              │
              ▼
       [实时计算安阳距离 (Haversine)] + [查询 Open-Meteo 天气 (带 15 分钟 localStorage 缓存，避免 429 限流)]
              │
              ▼
       [更新全局 Atmos 色温] (下雨→冷月青灰光晕 / 晴昼→暖金光晕 / 夜晚→玄骨暗铜)
```

### 3.2 自由占卜问题 → 商代贞人命辞路由器 (`parseIntentToShangCharge`)
* **前端完全自由输入**：用户在龟甲上方的空白宣纸输入区写下任何语言的问题（例：*"Should I leave my job to start a studio?"* 或 *"下周去安阳旅行会下雨吗？"*）。
* **零 Token 本地意图路由**：
  1. 提取输入词根并匹配 6 大商代占卜范式：
     * **Rain / Sky (`卜雨`)**：识别 rain / weather / storm / 雨 / 雪 / 晴 → `「干支卜，贞：今日其雨？」`（自动联动 Open-Meteo 今日降水概率作“当代验辞”）
     * **Journey / Move (`卜出入`)**：识别 travel / flight / trip / move / 出行 / 远行 / 归 → `「干支卜，贞：出入亡灾？」`
     * **Action / Career (`卜作事`)**：识别 work / job / startup / exam / 事业 / 创业 / 考试 / 决定 → `「干支卜，贞：作事利贞？」`
     * **Family / Birth (`卜娩嘉`)**：识别 baby / birth / family / love / 孩子 / 婚恋 / 家 → `「干支卜，贞：室家其嘉？」`
     * **Peace / Health (`卜宁`)**：识别 health / sleep / anxious / sick / 安 / 病 / 平安 → `「干支卜，贞：身其宁亡疾？」`
     * **General (`卜旬吉`)**：兜底归入 → `「干支卜，贞：今旬亡祸？」`
  2. 随后将用户的**原始自然语言问题 + 自动生成的甲骨文商代命辞**一同镌刻到全屏暗场龟腹甲上，长按灼烧裂纹，触发确定性《周易》六十四卦 + 殷墟占辞判读。

### 3.3 「灼骨问卜」五幕物理交互 × 全语种完整文字断辞体系

#### 五幕物理交互流水线 (`PyromancyStage.tsx`)
1. **幕一 · 请甲拂尘**：龟腹甲覆盖半透明黄土/烟尘 Canvas 遮罩，用户手动擦拭揭示真迹，指针/陀螺仪驱动龟甲边缘青铜高光扫掠。
2. **幕二 · 立辞刻骨**：支持全球任意城市输入/GPS 定位 + **100% 自由输入任意语言问题**；自动路由为商代四段式命辞，骨刀沿甲缘逐笔刻字并崩落微尘火花。
3. **幕三 · 钻凿拖火**：龟甲透视出 4 处商代“钻凿隐穴”；用户拖拽底部红热灼木至心仪隐穴按住施灼，触发焦黑碳化环扩散、橙红热脉光晕、升温炭火音效与手机渐强震动。
4. **幕四 · 裂兆致墨**：从**用户所选隐穴**真实爆裂出 `兆干 + 兆枝`（兆枝角度直接参与梅花易数/占辞吉凶计算！），随后用户轻滑裂纹完成“施朱/致墨”点亮，龟甲收束为顶部标本。
5. **幕五 · 展卷合参（完整多语种文字断辞）**：
   * **全 6 语种原生完整文本（EN / ZH / FR / DE / ES / JA）**：彻底消除回退英文的半成品现象，64 卦卦名、卦象解读、6 爻动爻辞、商王占辞、分场景指引均支持 6 语种完整输出。
   * **五段式完整文字报告（支持一键复制全文 + 导出黑金签名海报）**：
     1. **问卜缘起**：记录原始问题、所在城市、真太阳时、所选钻凿穴位与裂纹仰俯角度。
     2. **殷墟四段式卜辞档案**：完整呈现 `叙辞（干支纪日） → 命辞（所问转化） → 占辞（商王依兆枝仰俯断吉） → 验辞（实况气象或七日应验提示）`。
     3. **《周易》六十四卦与动爻详批**：六爻动态点亮 + 上下卦五行生克 + 本卦原典 + 动爻专属启示。
     4. **分场景生活指引**：针对用户所问具体领域（今日/本周运势、晴雨、出行、求子育儿、事业抉择、身心安康）给出详实完整的文字建议。
     5. **安阳殷墟时空溯源**：关联该卜辞体例的安阳出土出处与距用户的真实公里数。

---

## 4. 「象形画卷」Remotion 代码动画 × GIF 导出架构

### 4.1 时间轴设计 (`OracleScrollComposition.tsx`，180 帧 @ 30fps = 6 秒)
* **Layer 0（背景）**：`scroll-ink.mp4`（Muse 视频循环）叠加极细宣纸暗纹与慢速漂浮金粉。
* **Layer 1（`0s ~ 2.5s` 原句淡出）**：
  * `0~35f`：用户写下的日常语句以 `Cormorant Garamond / Noto Serif SC` 居中微光浮现。
  * `35~75f`：原句 `opacity` 从 `1 → 0`，同时施加轻微 `blur(0px → 8px)` 与向上飘散位移，呈现“字意化烟散入墨海”。
* **Layer 2（`2.0s ~ 5.0s` 甲骨逐笔显影）**：
  * 提取的 2~6 个考证甲骨矢量字按 **天象（上）· 山川（中）· 生灵心念（下）** 空间错落定位。
  * 依据各 `<path>` 的近似长度驱动 `strokeDashoffset` 从满值归零，呈现**“刀刻流金生长”**效果。
* **Layer 3（`4.5s ~ 6.0s` 安阳印章落款）**：
  * 左下角缓缓印下「安阳殷墟 · 癸卯」朱金方印与当日日期、距安阳公里数，最后 1 秒留白余韵定格。

### 4.2 双轨导出机制
1. **端内实时播放（`@remotion/player`）**：用户在「象形画卷」写完一句话，无需等待服务器，页面内即刻以 60/30fps 播放这段专属代码微电影。
2. **端内一键保存 GIF（`gifenc`）**：点击「保存动态画卷 (.GIF)」，后台离屏 Canvas 在 ~1 秒内按同一时间轴渲染 48 帧（`540×960 @ 10fps`），由 `gifenc` 量化编码后直接触发浏览器下载 `.gif`（手机长按即可存相册发微信/IG）。
3. **可选高阶高清 MP4 渲染**：同时在工程内配置好 Remotion 导出入口（`npm run render:scroll`），方便你在本地电脑一次性导出 1080×1920 高清 MP4 用于宣发。

---

## 5. 各项任务安排与多 Agent 协作排期

| 阶段 | 任务编号与名称 | 负责 Agent / 工具 | 核心交付物与验收标准 |
| :--- | :--- | :--- | :--- |
| **Phase 0**<br>物料准备（同步进行） | **T0.1** Muse 氛围视频生成 | **用户手动（Muse.ai）** | 生成 `daily-cover.mp4`、`pyromancy-ember.mp4`、`scroll-ink.mp4` 放入 `public/videos/`。 |
| | **T0.2** 黑金宣纸暗纹补图 | **`image-generator`** | 生成 1 张高质量黑曜石宣纸暗纹卷轴图（供无视频时默认留白肌理）。 |
| **Phase 1**<br>底座与大气层 | **T1.1** 依赖安装与声景引擎 | **主控架构师** | 安装 `@remotion/player`、`gifenc`、`motion`；升级 `audioAndExport.ts`（拂尘、刻骨、升温炭火、裂骨、编磬、钵音环境声）。 |
| | **T1.2** 展柜壳层与 Monet 交互层 | **主控架构师** | 实现 `MobileVitrineShell.tsx`（9:16 留白展柜）、`AtmosphereCanvas.tsx`（星砂涟漪）、`ArchaeologyCursor.tsx`（烛光窥镜）、`AmbientVideoLayer.tsx`。 |
| **Phase 2**<br>自由度与内容层 | **T2.1** 全球定位与自由问卜路由 | **主控架构师** | 实现 `geoAndIntent.ts`（Open-Meteo 任意城市搜索 + 天气 15min 缓存 + 自由提问转商代命辞）。 |
| | **T2.2** 6 语种完整周易与每日馆藏 | **主控 + `Codex`（可选离线）** | 补全 `zhouyi.ts` 64 卦 6 语种完整文字详批、6 爻动爻辞、分场景断语及 `dailyCurated.ts` 每日一字库。 |
| **Phase 3**<br>四大核心舞台 | **T3.1** 「每日殷契」镂空日历 | **主控架构师** | 实现 `DailyOracleStage.tsx`（干支镂空封面透视视频 → 烟雾溶散掀开 → 殷墟视差长廊）。 |
| | **T3.2** 「名章译义」与「灼骨五幕」 | **主控架构师** | 重塑 `DecoderStage.tsx`（SVG 逐笔刀刻）与 `PyromancyStage.tsx`（拂尘→刻辞→拖火→裂兆涂墨→完整多语文字报告）。 |
| | **T3.3** 「象形画卷」Remotion + GIF | **主控架构师** | 实现 `OracleScrollComposition.tsx`（原句淡出→甲骨显影）+ `gifExporter.ts`（前端一键导出 `.gif`）。 |
| **Phase 4**<br>验收与交付 | **T4.1** 编译与真机双端实测 | **`browser` (`flash` 模型)** | 在 `390×844` 与 `1280×900` 实测镂空日历、自由城市/提问、五幕灼骨、6 语种完整断辞、Remotion 播放与 GIF 下载。 |

