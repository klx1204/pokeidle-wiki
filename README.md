# PokeIdle Wiki

非官方 **PokeIdle.com** 中英双语图鉴 / 招式表 / 地点表。

- 在线访问：<https://klx1204.github.io/pokeidle-wiki/>
- 纯静态 HTML / CSS / JavaScript，无构建步骤、无图片、无第三方运行时依赖。
- 数据来自 pokeidle.com 前端 bundle；中文译名来自 PokeAPI 官方简中名称；中文招式说明来自 [pokemon-dataset-zh](https://github.com/42arch/pokemon-dataset-zh)（MIT，整理自神奇宝贝百科）。

## 功能

- **413 只可玩宝可梦**：种族值、属性、特性、蛋组、进化链
- **954 个招式**：类型、分类、威力、命中、PP、附加效果、可学宝可梦反查
- **升级学招 + TM/HM 兼容**：59 个机器
- **三个地区（关都 / 城都 / 丰缘）**：124 条野外路线、154 个地点；遭遇概率、等级段、连接地点、解锁条件
- **关系地图**：按地区把地点和 `connections` 画成可点击的节点图，保留原来的列表视图
- **中英双语**：中文界面附英文小字对照；英文界面全英文
- **搜索**：中英文名、图鉴编号、属性、特性、可学招式
- **日夜主题**：跟随系统 / 日间 / 夜间，选择会保存
- **响应式**：手机竖屏、手机横屏、iPad 竖屏/横屏、桌面分别布局

## 本地运行

```bash
cd pokeidle-wiki
python3 -m http.server 8765
# 打开 http://127.0.0.1:8765/
```

直接双击 `index.html` 无法加载数据（`fetch` 受 file:// 限制），请用任意静态服务器。

## 目录

```
index.html            单页入口
assets/style.css      全部样式（主题变量 + 响应式）
assets/app.js         路由、搜索、渲染
data/app.json         合并后的图鉴数据（约 1 MB，gzip 后约 130 KB）
```

## 数据与免责声明

数据仅用于个人研究与粉丝 Wiki。Pokémon 及相关名称归 Nintendo / Creatures Inc. /
GAME FREAK inc. / The Pokémon Company 所有。本站与 pokeidle.com 无隶属关系。

游戏内只有 413 只可玩物种；招式表虽有 954 条，但只有 80 条带真正实现的附加效果。
TM 兼容表只覆盖 279 只。地点分为关都（48）、城都（44）、丰缘（62）三张图，城都/丰缘需要通关前一地区后解锁。
以上限制在「关于」页也有说明。
