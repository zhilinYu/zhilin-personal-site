# 灵机派 OS

「一些灵感，在这里变成作品。」首页是成都晚霞下的像素桌面。双击 `打开灵机派.command` 在 Mac 上启动本机预览，或者使用 Node.js 22 运行 `node tools/preview.mjs` 后访问 <http://127.0.0.1:8795/>。可以直接用浏览器打开 `index.html` 查看主要内容。像素跳跃和 3D 游戏画廊需要本地 HTTP 服务。行情和外部链接需要联网，静态预览不会发起付款。

首页首屏的「关于灵机派」窗口内提供 A 股投研提示词与工具入口；详情弹窗会列出相关提示词或服务，可直接查看或微信扫码购买。每个条目都可分享直达链接，例如 `/?item=trend-leader#research`，关闭详情后会清理 `item` 参数。禁用 JavaScript 时，页面会显示完整的产品、服务和文章静态正文；构建会同时生成 `robots.txt`、`sitemap.xml` 与供 AI 检索引用的 `llms.txt`。

| 桌面入口 | 内容 |
| --- | --- |
| `#cinema` | 灵机影院，五部 GPT-6.3 Astra 在线短片与三部本地星空短片，支持选片、进度跳转与全屏 |
| `#lab` | 灵机实验室，茶杯与探头、镜头连续性和像素画室 |
| `#wallpaper` | 内置像素壁纸、本机图片和窗口配色 |
| `#projects` | 精选项目与创作示例 |
| `#library` | 非股票类提示词与 Skills，支持主题、类型和关键词筛选 |
| `#articles` | 创作手记 |
| `#research` | 股票研究，炒股提示词、观澜历史试算、行情查询、自选股、研究手记、本地研究卡、时间穿越实验和购买记录 |
| `#play` | 五款 GPT-6.3 Astra 游戏、四款 AI 游戏画廊内置游戏、星空邮差、经典小游戏和完整游戏画廊 |
| `#music` | A 面为 6 首像素合成曲，默认打开的 B 面为 Holizna 的 13 首完整 CC0 录音，支持离线播放、进度拖动、顺序连播和单曲循环。详见[音源记录](assets/desktop/mixtape/CREDITS.txt)。 |
| `#spark` | 随机发现已发布的作品、手记和创作练习 |

右键点击桌面空白处可以换壁纸或整理图标。拖动窗口右下角调整大小，拖动标题栏至左右边缘可分屏，拖到顶端最大化。右键点击任务栏按钮或标题栏可以管理窗口。手机上点顶部的小风景图标即可换壁纸。点时钟可查看日历。

壁纸、图标位置和自选股保存在当前浏览器，本地图片仅存于 IndexedDB。照片可在个性化窗口移除。左上角菜单还有服务与合作、桌面指南与配色。任务栏可最小化或恢复应用，右上角四格按钮可收起或恢复全部窗口。研究卡只写入当前浏览器的本地存储，切换预览地址或浏览器前可导出 TXT。

关于窗口、服务与合作和开始菜单均提供「加我微信」。联系二维码使用单独的静态图片，不参与结算。随身听在用户主动选择后播放，最小化继续播，关闭、切换磁带或播放电影时停止。

像素桌面的独立素材在 `assets/desktop/`。四套备选设计仍在 `lingjipai-four/`，不参与正式首页构建。桌面壁纸、虚构头像和作品封面均为生成插画。

## 开发与验证

需要 Node.js 22 或更新版本和 Python 3.9 或更新版本。

```sh
npm ci --ignore-scripts --no-audit --no-fund
python3 -m pip install --only-binary=:all: -r payment/requirements.txt
npm test
python3 -m unittest discover -s payment/tests -v
npm run build
```

`npm run dev` 启动本地网站与内容编辑服务：网站 `http://127.0.0.1:8766/`，后台 `/admin/`，编辑代理仅监听本机 8081。如果 Mac 临时目录是符号链接或含中文，可在本机用 `TMPDIR=/private/tmp python3 -m unittest discover -s payment/tests -v` 运行备份测试。

## 本地支付模拟

```sh
npm run preview:payment
```

打开 `http://127.0.0.1:8777/`。页面和付款弹窗明确标注模拟；二维码无法付款，下载为测试占位 ZIP。模拟网关不读取商户密钥，测试订单和文件放在静态目录外的临时目录，退出后清理。仅模拟入口注册 `/__test__/state`，正式支付服务没有此路由。

本地自动化覆盖支付成功、失败、取消、重复点击和回调、恢复订单、关闭或返回后异步响应、退款后拒绝再次交付。测试使用替身，真实付款退款、真实通知和跨设备验收仍须另行授权完成。

## 源码和发布

- `content/` 存放后台编辑的内容。开启公开展示的文章进入手记，带「股票研究」标签的文章单独列在研究区。提示词与 Skills 支持搜索，工具箱默认先展示六项。收费条目只含公开介绍。
- `content/settings/market.json` 对应后台「站点设置 → 实时行情」。股票研究窗口使用这份配置。`assets/market.js` 只在行情页可见且窗口处于前台时轮询腾讯行情。开盘期间每 5 秒刷新报价，每分钟刷新分时。接口不可用时不影响其他内容。
- `tools/build.mjs` 读取 `templates/index.html` 和内容目录生成首页。精选作品的顺序和封面在 `works()` 中配置，标题与说明来自对应的产品或 Skill。窗口和应用样式在 `assets/desktop/`，窗口管理、快捷入口和研究卡在 `assets/desktop/os.js`，详情、筛选与配色在 `assets/skin.js`。个人署名和个人账号链接在 `publicCopy()` 中转为品牌展示，后台原稿保留。`tools/seo.mjs` 根据同一批公开内容生成首页 SEO 元信息、JSON-LD、静态降级正文、`robots.txt`、`sitemap.xml` 和 `llms.txt`；详情直达链接使用 `?item=<id>#<anchor>`。
- `node tools/export.mjs` 导出 `deployment/site/`。生成包不提交 Git，脚本和样式链接带内容哈希，并包含根目录的 `robots.txt`、`sitemap.xml`、`llms.txt`，由现有静态站点直接提供。
- `payment/`、`deploy/`：沿用既有支付、私有交付和发布备份门禁；私有配置、订单库和其他收费商品 ZIP 均不进入 Git 或静态发布包。按原文件 SHA-256 命名的量化风控 ZIP 是用户提供并明确要求公开的静态附件，内容与来源保持原样。
- `.github/workflows/verify-site.yml`：分支和 PR 仅测试构建，不接触服务器或部署凭据。
- `.github/workflows/content-deploy.yml`：沿用已上线 CMS 的静态发布流程，只发布公开内容，不重启支付服务。
- `.github/workflows/deploy.yml`：保留既有 main 支付文件触发和手工发布入口；发布前通过既有备份门禁，上传新版导出包。只有支付运行文件或服务单元改动才更新并重启支付服务；测试和说明改动不触发重启。上传支付运行文件使用明确清单，不复制测试、模拟入口、订单或配置。

合并到 `main` 会按上述触发规则自动发布。两个生产流程沿用 `zhilin-production` 串行锁；混合更新可能分别运行，但均构建同一提交的静态包。

## 支付商品

量化风控原始 ZIP 已核验并以静态附件免费提供，不显示付费价格或购买入口；这是研究提示词与学习模板，不提供实时行情、已回测策略或收益保证，也不据此推定开源许可。旧 SKU 记录保留但不再前端销售，既有订单仍可从“我的购买”找回。趋势龙头、游资弹性、逆势抗跌、涨停回吐仍各 ¥9.9；旧版 ¥39.9 合集仍支持历史订单恢复。其他 SKU 价格、服务端和支付记录保持不变。构建会拒绝重复 SKU、改绑原商品或与既有服务端金额不一致的价格。

## 内容后台上线前提

CMS 已在既有生产站接入，可编辑文章、提示词和 Skills，默认草稿不公开。本次保留现有 OAuth 服务与固定账号校验、`public_repo` 范围、回调协议和受限配置，不创建凭证或扩大权限。

`deployment/` 下的 YAML 是接入示例，实际工作流位于 `.github/workflows/`。CMS 原有生产验收记录保留；本次仅做非交易检查，不重新授权账号或创建订单。真实支付验收仍待另行授权。

## 三个桌面应用的数据

- 灵机影院的五部 GPT-6.3 Astra 短片直接播放 [OpenAI Showcase](https://developers.openai.com/showcase/videos) 的在线原片，封面为原片静帧。中文片名为本站译名，作者、英文原名和制作过程链接随影片切换。
- 星空放映室的三部影片来自欧洲南方天文台。取帧和转码记录见 [影片来源](assets/desktop/films/CREDITS.txt)。变更片单时同步更新 `assets/desktop/features.js` 与 `templates/index.html` 里的可见署名。
- 灵机实验室的 `ontology.js` 与 `scenes.js` 取自相邻通用本体项目的引擎和三份演示模型。像素画室与桌面壁纸共用 `scenery.js`，保存风景时只记录天色与随机种子。
- 观澜的 `backtests.js` 来自观澜 V1.4.1 的 100 天和 250 天历史试算表，截止 2026-12-16 收盘。列依次为日期、沪深 300 点位、跟随涨势、下跌后反弹、放量创新高三组金额，每组先原方法后调整版。网页使用独立起点计算基准金额和回撤。页面不连接模拟账户、交易服务或个人研究库。腾讯行情仅在行情页或主动查询时加载，不能取得时不显示替代值。

## 小游戏来源

GPT-6.3 Astra 精选来自两个 MIT 许可的项目。模型依据为作者仓库的说明和游戏清单。安装包含编译好的游戏，浏览时无需访问 GitHub。许可原文见 [LICENSES.txt](assets/desktop/astra/LICENSES.txt)。

- [游园](https://github.com/Justaboringname/youyuan/tree/001e835ca439c91bfad6b9935409494ac196d292) 提供 3D 园林和封面。桌面端使用 WASD 移动、E 引路，手机上可使用底部触屏控制。需要 WebGL 2。
- [43gg](https://github.com/JerryLiu369/43gg/tree/406622b260ce69264f83ac3d2302d08bbace2dee) 提供飞跃雪线、啵啵汽水厂、绳界和双生绣。封面为运行画面。游戏启动时才加载对应窗口，离开或最小化会暂停渲染。
- 如需重新导入以上版本，在相邻 ai_games 已有依赖的情况下运行 `node tools/import-astra.mjs <43gg 源码目录> <youyuan 源码目录>`。该工具使用 esbuild 打包四个游戏组件并保留第三方许可，不运行上游仓库脚本。若升级版本，请更新版本记录、许可与游戏截图。

`node tools/sync-arcade.mjs` 从相邻的 `ai_games/dist/static` 读取已构建的画廊和公开资料。该步骤不启动游戏服务，不导入数据库与个人成绩。桌面通过 `assets/ai-games/embedded.js` 和 `embedded.css` 接入游戏窗口、触控和暂停逻辑。重建站点无需依赖相邻项目。

星空邮差保存在 `assets/desktop/postal.js`，其他小游戏源码与试玩页保存在 `assets/games/`，首页提供 2048、方块时间、坦克大战和像素跳跃的试玩入口与来源链接。此前实现的玩法参考与许可证说明见 [`assets/games/README.md`](assets/games/README.md)。
