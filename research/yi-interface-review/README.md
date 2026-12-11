# 四川规范彝文界面审校包

基线：`f6dd5c9ac8429339827de21401ebe6fe846db665`；整理日期：2026-12-11。

审校资料仍放在 `research/yi-interface-review/`，由现有发布规则排除。本 PR 另将已核对的英语、汉语、法语彝文名称接入现有 yi-preparation.html 的生成器，附 CLDR 来源和未完成说明。不启用彝文整站模式，不更改语言切换、在线分享、AI、密钥或费用配置。

## 上线范围判断

| 项目 | 状态 | 建议 |
| --- | --- | --- |
| 英语 ꑱꇩꉙ、汉语 ꍏꇩꉙ、法语 ꃔꇩꉙ | Unicode CLDR ii.xml 的语言代码路径已核对 | 已接入彝文准备页正文的语言名称列表；可随准备页局部上线，不代表整站彝文版完成 |
| 词典 ꅇꍝ / ddopzhy | 高校教材原页已核对，待母语审校 | 暂留审校包 |
| 书、阅读、学习、选择、寻找 | 基础词候选，有来源和义项限制 | 不自动拼接标题或控件，暂留审校包 |
| 首页、彝文名称 | 网页实际用例候选 | 不自动认定本站语境已审校 |
| 推荐、文学、音乐 | 仅搜索索引证据 | 暂不上线 |
| 语言书浏览器、检索与比较、学习导览及未译提示 | 未取得完整对应译文 | 保留中文和待翻译／待审校标记 |

## 来源与限制

- 三项语言名称：[Unicode CLDR 四川彝语数据](https://raw.githubusercontent.com/unicode-org/cldr/main/common/main/ii.xml)。路径为 localeDisplayNames/languages/language，代码 en、zh、fr。main 会变化，具体采录值保存在清单，不以它推导简繁、双语或其他标题。
- 词典候选：[沈宏、林範彦《ノス・イ語 語彙集》](https://tufs.repo.nii.ac.jp/record/2001706/files/B660_ILC2025_NuosuYi2.pdf?download=1)，东京外国语大学AA研，2026，ISBN 978-4-86337-660-1；印刷页13 / PDF第14页，日语释义“辞書”。这是诺苏语—日语教材，不是大陆彝汉教材。以金河次方言为主，附标准词形栏；已核对本条无另列标准异形，网站用法仍待审校。
- 选择、寻找：同教材印刷页47、51 / PDF第48、52页，原释义“選ぶ”“探す”。一般动作词义不自动等于软件按钮译法。
- 书、阅读、学习：[《凉山彝语会话六百句》第4课教学转录](https://www.babelstone.co.uk/Yi/lesson_04.html)。李民、马明原作，四川民族出版社1981年；当前见到的是境外个人教学转录，不是出版社原页。
- 首页及文字名称：[人民网彝语版](https://yi.people.com.cn/)实际导航与标题用例。

不上传教材PDF、原页图像、整本词典或第三方语料。完整来源、访问限制、未采用原因和逐项位置见 priority-catalog.json。

## 验证与预览

在本目录运行：`node validate-priority.mjs`。

用本地静态服务器打开 preview.html；预览是审校界面，不是已完成的线上彝文网站。它不提供投稿、公开写入或自动翻译。330项优先原文来自基线页面快照和动态字符串，不是全站、全部42条记录及全部错误状态的完整审计。

校验包括候选来源、保留未译状态、三个完整标题不得被基础词替代及预览无写入。另运行 `node --test tests/yi-locale-names.test.cjs`：3项通过，覆盖三语生成器输出、11项原待译记录保持未译、本地字体与上游Git blob一致及OFL许可。准备页正文在手机窄屏和桌面宽度检查未见横向溢出；本地字体加载检查通过。没有运行整站 pnpm test / validate / build；本地预览使用真实准备页生成器和样式，不包含整站共享导航与完整语言切换回归。

本地字体来自 [Google Fonts 的 Noto Sans Yi](https://github.com/google/fonts/blob/main/ofl/notosansyi/NotoSansYi-Regular.ttf)，上游 blob `e4b5cd63898cc578a0725ad2533032ab22a259e7`，随附 SIL OFL 许可，未修改字体字节。只在新增列表使用，无第三方字体请求。

提交和PR标题保留 [skip netlify]；不合并、不部署。



