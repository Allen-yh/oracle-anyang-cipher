# ORACLE · 殷契 (Anyang Cipher)

> 3,200-year-old Visual Source Code — An interactive museum dark-gold PWA & mobile app promoting **Anyang Yinxu** and **Oracle Bone Script (甲骨文)** globally.

## 体验内容

- **名章译义**展示甲骨、金文、小篆、隶书、现代字形和简帛字例。图像按字例附出处。甲骨路径使用 [JGW-1203](https://github.com/aylqs2025/oracle-bone-jgw-1203)（CC BY 4.0），新增公版历史字例链接见页面。
- **商代灼骨**用模式图演示双联凹穴、施灼和翻面观兆，附 [中研院 R044284 馆藏图录和三维模型](https://archeodata.ihp.sinica.edu.tw/Publications/3DAA/object.php?item=54)。
- **周易起卦**按 [朱熹《筮仪》](https://www.wenlinshe.com/chapter/skqs_jingbu/yuan-ben-zhou-yi-ben-yi/juan-mo-xia.html) 记录十八变，再按 [《易学启蒙·考变占》](https://www.shidianguji.com/zh/book/HY3251/chapter/1kuow5lzh74m3) 取辞。六语经文按卦号和爻位索引。古文底本为 [decoding-iching 转录](https://github.com/muyen/decoding-iching/tree/main/data/zhouyi-64gua)，英文参考为 [jesshewitt/i-ching](https://github.com/jesshewitt/i-ching)（CC0）。其他语种含辅助转述，页面与古文同时对照。
- **象形画卷**分词并按句段选取可追溯的甲骨字形，预览和 GIF 共用渲染。未能匹配的句段保留原文字幕。
- **殷墟馆藏展区**使用原视频的远景片段，完整画幅在浏览器内低速循环。正文字体使用本地 Noto Serif 子集，授权见 `public/fonts/OFL-Noto.txt`。

离线附近城市匹配使用 [GeoNames cities5000](https://download.geonames.org/export/dump/)（[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)），随包节选地名、中心坐标、国家和时区并简化坐标精度。天气查询使用匹配城市的中心坐标。

## Local Development
```bash
npm install
npm run dev
```

## Cloud Android `.apk` Packaging (Zero Local Android SDK Needed)
1. Push this project to a GitHub repository (`main` branch).
2. Open the **Actions** tab → **Build Android APK (Capacitor)** will automatically build `app-debug.apk` in the cloud using GitHub's free Linux/Java runners.
3. Download the `oracle-anyang-cipher-debug-apk` artifact and install directly on any Android phone.
