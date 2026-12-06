import { lexicalCopy, lexicalParallel, phrasePairs } from "./reader-lexical-copy-tools.mjs";
import { pipelineProse } from "./reader-pipeline-translations.mjs";

export const namchaCopy = lexicalCopy("NAMCHA BARWA", {
  "zh-Hans": [
    ...Object.entries(pipelineProse).map(([original, translation]) =>
      [original, Array.isArray(translation) ? translation[1] : translation]),
    ["IDENTITY", "身份"], ["NAME", "名称"], ["LITERARY", "文学层"],
  ],
  parallel(html, zh) {
    const localized = lexicalParallel(html, zh)
      .replace('class="section literary-chapter" id="poem"', 'class="section literary-chapter" id="poem" data-reader-shared-poem');
    if (zh) return localized.replace('aria-label="Poem language"', 'aria-label="诗歌语言"');
    return localized
      .replace('alt="文学视觉创作：云雾环绕的雪山、森林与湖面"', 'alt="Literary illustration of cloud-wrapped snowy peaks, a forest and a lake"')
      .replace('alt="南迦巴瓦峰西坡实拍：陡峭岩壁、冰雪沟槽和复合山脊位于深蓝天空下"', 'alt="Photograph of the west face of Namcha Barwa, with steep rock, snowy gullies and ridges under a deep blue sky"')
      .replace(/<button id="poem-tab-(zh|en)"[^>]+>/g, (button, language) => language === "en"
        ? button.replace('aria-selected="false"', 'aria-selected="true"').replace(' tabindex="-1"', "")
        : button.replace('aria-selected="true"', 'aria-selected="false" tabindex="-1"'))
      .replace(/<article id="poem-panel-(zh|en)"[^>]+>/g, (panel, language) => language === "en"
        ? panel.replace(" hidden>", ">")
        : panel.replace(/>$/, " hidden>"));
  },
  parts: {
    en: phrasePairs(`
中文原作 · 网页标点整理 | Chinese original · Punctuation edited for the web
尚待藏语母语者逐句审校；当前版本用于保存语义与诗节对应，不标作正式藏语诗歌。 | Line-by-line native Tibetan review is pending. The draft preserves meaning and stanza alignment for review.
尽量保留作者原声与行序。网页标点作必要整理；“吹動”规范为“吹动”；诗中明显错字“情青的面容”整理为“青春的面容”。未经顺写的独特句式及 emoji 均保留。完整 raw note 保存在统一 Dataset 中。 | The author's voice and line order are preserved where possible. Web punctuation was adjusted, 吹動 is written 吹动 in simplified Chinese, and the apparent typo 情青的面容 is corrected to 青春的面容. Unusual sentence structures and emoji are retained. The complete raw note is preserved in the unified dataset.
此链接作为相关创作保存。其具体内容未能独立核验，因此本页不描述画面、声音、时长或创作方法。 | This link is retained as related creative work. Its contents could not be independently checked, so the page makes no claims about imagery, sound, duration or method.
可指雷电， | can mean lightning, while
可指燃烧／闪耀，整体较符合。“如火”是汉语说明性补充，并非额外藏文词素。 | can mean blaze or shine, making the whole interpretation close. The Chinese words 如火, “like fire”, are explanatory.
逐层对应 | Corresponds element by element:
“天”＋ | “sky” +
“铁／金属”＋ | “iron or metal” +
“燃烧／闪耀”，词面符合度高。 | “blaze or shine”. This is a close literal rendering.
抓住 | Captures the image in
“天铁／陨铁”的来源意象，但把“铁／金属”泛化为“石头”，并省略 | “meteoric iron”, while generalizing the iron or metal to stone and omitting
“燃烧／闪耀”。 | “blazing or shining”.
7782 米、林芝最高峰、喜马拉雅山东端。 | 7,782 metres, the highest peak in Nyingchi, at the eastern end of the Himalayas.
“直刺蓝天的战矛”释义及 7782 米记录。 | The “lance piercing the blue sky” interpretation and 7,782-metre elevation.
并列“雷电如火燃烧”“直刺天空的长矛”，并说明后者的史诗意象语境。 | Lists “thunder and lightning blazing like fire” and “long spear piercing the sky”, and explains the epic imagery of the latter.
7782 米、“刺向苍穹的利矛”与“众山之父”称谓。 | 7,782 metres, the image of a sharp spear piercing the heavens, and the honorific “father of the mountains”.
天空、天铁／陨铁／雷电、燃烧／闪耀等词义。 | Senses including sky, meteoric iron or lightning, and blazing or shining.
Cherry933 于直白观景台拍摄的西坡实景；CC BY-SA 3.0。 | West-face photograph by Cherry933 from the Zhibai viewpoint, CC BY-SA 3.0.
花园序言、诗歌及 raw note，作者在本项目对话中提供，2026-08-31。 | Garden prelude, poem and raw note supplied by the author in the project conversation, 2026-08-31.
西藏日报藏文网站、Rangjung Yeshe 地名条目与京都大学学术地图均使用 | The Tibetan-language Tibet Daily website, the Rangjung Yeshe place-name entry and the Kyoto University academic map use
。部分二手网页写作 | . Some secondary sites give
；本页采用证据更充分的 | . This page uses the better attested
主写法，并把 | as the primary spelling and treats
记为异写而非主形式。 | as a spelling variant.
天空、天、苍穹 | Sky or heavens
词典义包括 sky、heaven、atmosphere。 | Dictionary senses include sky, heaven and atmosphere.
铁、金属 | Iron or metal
与前词组成 | Together with the previous word this forms
，不宜只把两个词机械拆开。 | , which also has compound senses.
天铁／陨铁；霹雳／雷电 | Meteoric iron; thunderbolt or lightning
燃烧、闪耀、发光 | Blazing, shining or glowing
较直接的词面译法： | More literal readings:
“燃烧／闪耀的天铁（陨铁）”；若把 | “Blazing or shining meteoric iron”. If
作为整体取“雷电／霹雳”义，则可译作“燃烧／闪耀的雷电”。《普林斯顿佛教辞典》给出的 | is read as the compound “lightning” or “thunderbolt”, the name can mean “blazing or shining lightning”. The Princeton Dictionary of Buddhism’s gloss
也支持前一条路径。 | also supports the first interpretation.
汉语形式／解释 | Chinese form or interpretation
身份判断 | Classification
与藏文词面关系 | Relation to the Tibetan wording
音译＋类别词 | Transcription plus geographic category
最接近的语义转述 | Closest semantic paraphrase
直接词素译法 | Direct morpheme gloss
文化—形象解释 | Cultural or figurative interpretation
陨石意象转述 | Meteor imagery paraphrase
尊称／称谓 | Honorific title
雷电如火燃烧 | Thunder and lightning blazing like fire
燃烧／闪耀的天铁（陨铁） | Blazing or shining meteoric iron
直刺蓝天的战矛／直刺天空的长矛 | A lance or long spear piercing the sky
天上掉下来的石头 | A stone fallen from the sky
众山之父 | Father of the mountains
西藏自治区林芝市 | Nyingchi, Tibet Autonomous Region
“南迦巴瓦”大体随 Nam-jag-bar-wa 的声音转写，“峰”补出地理类别；南、迦、巴、瓦的汉字字义不翻译藏文词素。因此作为地名音译是合适的，但不能从汉字字面解释藏名。 | 南迦巴瓦 broadly transcribes Nam-jag-bar-wa, with 峰 supplying the geographic category ‘peak’. The meanings of 南, 迦, 巴 and 瓦 do not translate the Tibetan morphemes. The transcription is suitable as a place name, with Tibetan meaning established independently of the written Chinese characters.
“南迦巴瓦峰”作为音译地名成立；“雷电如火燃烧”与“燃烧／闪耀的天铁（陨铁）”最接近藏文语义结构；“直刺天空的长矛”是有来源的史诗化形象解释，不是逐词直译；“众山之父”是尊称。诗中的容颜、面纱、森林与湖仍只属于文学层。 | 南迦巴瓦峰 is an established transcription. “Thunder and lightning blazing like fire” and “blazing or shining meteoric iron” most closely follow the Tibetan semantic structure. “Long spear piercing the sky” is a source-attributed epic interpretation, and “father of the mountains” is an honorific. The poem’s countenance, veil, forest and lake remain literary imagery.
藏文名称中没有“长矛／战矛”或“刺入”的对应词素。它可与山形及《格萨尔王传》传统相连，但不宜标为直译。 | The Tibetan name has no corresponding morphemes for spear, lance or pierce. The interpretation can be associated with the mountain's shape and the King Gesar tradition. Its status is figurative.
名称本身没有“山”“众”“父”的对应词素；可作为有来源的文化称谓，不是山名翻译。 | The name contains no corresponding morphemes for mountain, many or father. This is a source-attributed cultural title.
词典同时记录 meteoric iron、thunderbolt、lightning 等义，因此整名可以有“陨铁”与“雷电”两条相近的理解路径。 | The dictionary records senses including meteoric iron, thunderbolt and lightning, yielding two related readings of the name involving meteoric iron and lightning.
可表达 blaze、burn、shine、glow。它不是“刺”或“长矛”。 | The senses include blaze, burn, shine and glow. They do not include pierce or spear.
南迦巴瓦峰西坡，从西藏林芝米林直白观景台拍摄。摄影：Cherry933，2008-12-30。来源： | The west face of Namcha Barwa from the Zhibai viewpoint in Mainling, Nyingchi, Tibet. Photograph: Cherry933, 2008-12-30. Source:
在花园里，水仙、迎春、春兰、杜鹃花、牡丹、月季，她们同时在春天盛开。和风吹在我的花园内，吹动着花的香气。 | In the garden, daffodils, winter jasmine, spring orchids, azaleas, peonies and China roses bloom together in spring. A gentle wind blows through my garden, carrying their fragrance.
中文为原作；英语、法语为文学译本；藏文为尚待藏语母语者审校的翻译初稿，不代表正式藏语诗歌定稿。 | Chinese is the original. The English and French are literary translations. The Tibetan is a draft translation awaiting native-speaker review.
依据本词条的山峰、云、森林与湖意象生成；并非南迦巴瓦真实地貌照片，不用于地理或名称证据。 | Generated from the entry's imagery of peaks, clouds, forest and lake. This illustration supplies no geographic or naming evidence.
林芝市人民政府资料将南迦巴瓦峰列为林芝最高山峰，并记载其位于喜马拉雅山脉东端。 | The Nyingchi municipal government identifies Namcha Barwa as the highest peak in Nyingchi and places it at the eastern end of the Himalayas.
林芝市人民政府、西藏自治区人民政府及中科院相关资料均采用 7782 米。本页据此采用该数值。 | The Nyingchi municipal government, Tibet Autonomous Region government and Chinese Academy of Sciences sources give 7,782 metres. This entry follows those sources.
雅鲁藏布大峡谷大拐弯 | Great Bend of the Yarlung Tsangpo Grand Canyon
南迦巴瓦峰与雅鲁藏布大峡谷及其大拐弯共同构成这一地区最鲜明的地理景观语境。 | Namcha Barwa, the Yarlung Tsangpo Grand Canyon and its Great Bend define the geographical setting described here.
名称释义、海拔与地理位置只依据独立列出的外部来源，并保留来源差异与不确定性。 | Name interpretations, elevation and location rely on independently listed external sources. Differences and uncertainties are retained.
花园、香气、青春容颜、云的面纱、森林、湖与爱意属于文学创造；它们不构成名称词源、语音关系或地理事实的证据。 | The garden, fragrance, youthful countenance, veil of clouds, forest, lake and affection are literary imagery. They provide no evidence about name etymology, phonetic relations or geographic facts.
`),
    "zh-Hans": phrasePairs(`
Evidence Status: Reviewed · Unrated (entry mapping only). Featured selection is editorial, not an evidence grade. Pending is a valid research result. | 证据状态：已审阅 · 未评级（仅指词条映射）。精选由编辑选定，证据等级单独记录。待核也是有效的研究结果。
Provenance only. Earlier wording is retained for comparison; the frozen classifications above govern the current entry. Historical interpretations below are not newly endorsed. | 以下仅作出处存档，保留旧表述供比较。当前词条采用上方冻结分类，未重新确认以下历史解释。
Language Book · Second-Pipeline Pilot · Jinkai Liu | 语言书 · 第二流程试点 · Jinkai Liu
Proper-name identity; Featured lexical mapping: Not applicable | 专名身份；精选词汇映射：不适用
Proper-name identity and established public Chinese usage are distinct from verification of a statutory name register; that register remains Pending. | 专名身份和已见中文公共用法分别记录；法定地名登记仍待核验。
Competing source-attributed name interpretations are retained in Research. Morpheme interpretation is not proof of a unique naming history; poetic imagery supplies no name-etymology evidence. | 研究部分保留了有来源的不同名称释义。词素释义不能确定唯一命名历史，诗歌意象不构成名称词源证据。
Pending: statutory geographic-name register, unique naming history, local pronunciation/transcription review, Tibetan native-speaker poem review, some sources and height discrepancies. | 待核：法定地名登记、唯一命名历史、地方发音和转写审查、藏语母语者诗歌审校、部分来源及海拔数据差异。
Literary freedom ≠ historical evidence. Tibetan = Translation Draft / Native review pending. | 文学创作和历史证据分开记录。藏文为翻译初稿，待母语者审校。
`),
  },
});
