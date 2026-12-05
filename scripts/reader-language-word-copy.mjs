const pairs = text => text.trim().split("\n").map(row => row.split(" | "));

export const languageCopy = {
  title: ["LANGUAGE reading edition", "LANGUAGE 词条阅读版"],
  parallel(html, zh) {
    return html.replace(/<section class="section word-card literary">\s*<h2>七、文学附录：词汇意识流<\/h2>/g,
      '<section class="section word-card literary"><h2>七、文学附录：词汇意识流</h2><p class="boundary">' +
      (zh ? "作者文学原文。音节联想、旅行意象及宇航叙述均作为文学呈现。" :
        "English literary translation of the author’s original. Sound associations, travel imagery and the spaceflight narrative are presented as literature.") + "</p>")
      .replace(/<p>\s*English <strong>language<\/strong> is traced([\s\S]+?)<\/p>\s*<p>\s*英语 <strong>language<\/strong>([\s\S]+?)<\/p>/,
        (_, en, chinese) => zh ? "<p>英语 <strong>language</strong>" + chinese + "</p>" : "<p>English <strong>language</strong> is traced" + en + "</p>")
      .replace(/(The author also proposes researching whether the L sound[\s\S]+?proved\.)<br>\s*(作者还提出研究 L 音[^<]+)/,
        (_, en, chinese) => zh ? chinese : en)
      .replace(/(<p class="boundary">)(<strong>Package G\.2 classification:[\s\S]+?) · (<strong>G\.2 分类：[\s\S]+?)(<\/p>)/,
        (_, open, en, chinese, close) => open + (zh ? chinese : en) + close)
      .replace(/<strong>Two separate research objects · 两个独立研究对象：<\/strong> \(1\) the historical glyph lineage[^<]+/,
        original => zh ? "<strong>两个独立研究对象：</strong>（1）从早期字母符号经 lamed／lambda 至 L 的历史字形谱系仍有争议，确切的埃及源符号未定。（2）现代 L 带有内在语义关联的主张仍未验证，需要可操作的独立预测和数据集。" :
          original.replace(" · 两个独立研究对象：", ":").replace(/ 字形谱系史.*$/s, ""));
  },
  en: pairs(`
一、文学引言 | 1. Literary introduction
语言不是一堵墙，而是一座桥。 | Language is a bridge rather than a wall.
它连接思想与世界，连接人与人，也连接不同文明之间的意义。 当一个声音被说出，它不仅传递信息，也传递情感、方向、力量与文化。 语言因此不仅是交流的工具，更是一种能够组织世界的系统。 | It connects thought with the world, people with one another, and meanings across civilizations. An uttered sound carries information as well as emotion, direction, force and culture. Language is a system that organizes the world as well as a means of communication.
七、文学附录：词汇意识流 | 7. Literary appendix: lexical stream of consciousness
叙述：相通的语言 Collanguage 的写作与讲座目的 | Narrative: the purpose of writing and lecturing on Collanguage
我们正在面对即将来临的宇航时代，如同十五世纪的大航海时代。 旅行者号已经飞离太阳系，天宫空间站正在运行。 月球不再只是清冷寂寞的所在，人类的飞船已经光临。 火星，也正在从梦想逐渐走向现实。 | We face an approaching era of space travel, as people once faced the voyages of the fifteenth century. Voyager has flown beyond the solar system, and the Tiangong space station is in operation. The Moon is more than a cold and lonely place now that our spacecraft have visited it. Mars, too, is gradually passing from dream into reality.
当操着不同语言的人驾驶着飞船遨游太空的时候， 或许我们的汉字，可以成为不同语言之间的桥梁。 这华丽的象形文字，就像繁体字“華”本身， 如一个个有着鲜艳花朵的花的支架， 也会带给浩瀚寂寞太空里面的人以无限美好的想象， 进而引领人们创造出一个美好的世界。 | When people who speak different languages pilot their ships through space, perhaps Chinese characters can be a bridge between them. These splendid pictographs, like the traditional character 華 itself, resemble stands holding brilliant flowers. They may bring boundless and beautiful imaginings to people in the vast loneliness of space and lead them to create a beautiful world.
相通的语言 Collanguage，致力于未来在宇航时代， 形成一种可以通用的，并且让汉字拥有一席之地的语言文字。 | Collanguage seeks to develop a language and script that people can share in the coming age of space travel and in which Chinese characters have a place.
Language Book｜语言书，在这里构造了一个未来太空宇航中可以使用的语言解决方案。 当听别人说出英语、法语的时候，由于通语 Collanguage 所建立的规则与想象， 可以把这些语句转成高低错落的、音乐版的汉语； 或者把这些语句转成如手风琴拉动般的英语、法语， 实现一种美好交流。 | The Language Book imagines a language solution for future travel in space. Through Collanguage’s rules and imagination, a listener could turn English or French phrases into a musical Chinese with rising and falling notes, or play them back in English or French like the drawing of an accordion, making an exchange beautiful.
考虑不同语言文化的因素， 把汉语拼音规律用于跨语系语言研究， 这就是 Language Book｜语言书所探寻思考的。 把不同语系的语言联系起来， 或许这就是 Yoga 所教导的本意： 连接、相通、合一。 | The Language Book considers the factors of different languages and cultures and explores applying patterns in Chinese romanization to research across language families. Connecting languages of different families may be what Yoga was meant to teach: connection, communion and union.
在此研究的基础上， 我们希望构建一种以汉字与拉丁字母为基础， 由汉语、英语、法语以及其他有历史价值的语言共同构成的， 面向太空宇航时代的通用语言。 | On the basis of this research, we hope to build a shared language for space travel, written with Chinese characters and Latin letters and drawing on Chinese, English, French and other languages of historical value.
在花园里 | In the garden
在花园里，哪吒花盛开。 玫瑰、水仙、杜鹃花、牡丹、月季、君子兰， 石榴、桂树、没药、沉香。 和风吹在我的园内，吹动着花的香气。 | In the garden the Nezha flowers are in full bloom. Roses, narcissus, azaleas, peonies, China roses and clivias, pomegranate, osmanthus, myrrh and agarwood. A gentle wind moves through my garden, carrying the scent of the flowers.
我们朗朗而发出的语言，或者各种汇总语言音节与意义而成的词表， 就是一种词艺。 它是对一件事物在各种语言中的表达， 像艺术一样作一个联想，也用艺术加以表达。 | The language we speak out clearly, or lists that gather syllables and meanings from many languages, are a kind of word art. They express one thing through different languages, making an association as art does and giving it artistic form.
用音乐、绘画、文章，甚至象形文字艺术， 并且以图展现不同语言通过朗诵而存在的优美。 句子之间类似条块，或有联系，或无联系， 随意联想。 | Use music, painting, writing and even the art of pictographs to show in images how different languages become beautiful in recitation. Sentences are like blocks, sometimes connected and sometimes free of one another, inviting associations at will.
我们的生活本来就是飘荡片段的偶尔叠加，并非一种必然。 既然看惯了生活常见的，就来想象一下随心所欲。 | Our lives are an occasional layering of drifting fragments. They need not be this way. Since we have grown used to the ordinary, let us imagine what we please.
世界与人类最重要的事情，似乎都可以从 A 音开始： 大、家、甲、价、嫁、佳、la。 时空诞生之初，“大”是一个空间， 有头，有臂，有腿，有脚， 也是时间与空间的混成。 | The most important things in the world and in human life seem able to begin with the A sound: 大、家、甲、价、嫁、佳、la. At the birth of time and space, 大 is a space with a head and arms, legs and feet, and a mingling of time and space.
认字学习，我们小时候认的字， 应该都是几千几万年以来先人们对世界的感知而成的。 字的流水般传承过程里面，似乎是一种旅途； 旅途的歇息之处，就是我们这里。 | The characters we learned as children seem to have arisen from how our ancestors perceived the world over thousands and tens of thousands of years. Their transmission, flowing like water, seems a journey. Here is where that journey pauses to rest.
吸入新鲜的空气，太阳照在我们这里。 来来往往，如烟。 驱车而行，豁然开朗， 明亮如见城市乡村，坐贾行商，钱仓米仓。 | Breathing fresh air, we stand where the sun shines. Coming and going, like smoke. We drive and the view suddenly opens, bright with town and countryside, shopkeepers and traveling merchants, stores of money and rice.
靠树木站立，拿着盒子喝甘美河水的女孩与男孩之美， 伴着春来江水绿如蓝的景色，很中意。 车带我们旅行， 在须子纤维做成的板房子的窗下， 听街道的声音律吕，即音乐的律动。 | The beauty of the girl and boy standing by the trees, drinking sweet river water from a box, pleases me against the spring river green as indigo. The car carries us on. Beneath the window of a board house made of threadlike fibers, listen to the street’s pitches and the pulse of its music.
在古刹水堡的正中，悬挂名贵的画作或者雕刻。 或在画中，或在田野， 唱诵田野牧歌，热烤的炊烟， 奢贵的生活，牵着犬的妇人。 | At the center of an old temple and water fortress hang precious paintings or carvings. In the picture or out in the fields, singing a pastoral song, smoke from hot cooking, a life of luxury, a woman leading a dog.
季节变化，冬天带孩子去滑雪， 瀑布已经成冰瀑，撕凿破开坚冰。 每个人都有自己的生活， 如这样编排的版面。 | Seasons change. In winter take the children skiing. The waterfall has frozen and the hard ice is torn open and chiseled away. Everyone has a life of their own, like a page laid out like this.
我们知道，保守是难得的、稀有的奢侈品。 奢是大，大者。 我们按照时节时辰入窟入库， 倒下睡觉，没有拖沓， 没有太早，也没有太晚。 | We know that keeping to the old ways is a rare luxury. Luxury is largeness, the great. At the right season and hour we enter cave or storehouse and lie down to sleep, without delay, neither too early nor too late.
礼貌地待人。 在每个日期，每个刹那。 我们也要辩得激烈， 没有结论，明天再来。 | Treat people courteously, on each date and at each instant. We can argue fiercely too. If there is no conclusion, return tomorrow.
天也曾嘀嘀咕咕般昏暗， 我们希冀明亮起来； 昏暗与明亮，距离不近不远。 屋里倒下休息，外面水流， 花的香气四溢。 | The sky once darkened as though muttering. We hope it brightens. The dark and the bright are neither near nor far apart. Indoors we lie down to rest, outside the water flows, and the scent of flowers spills everywhere.
我们与家人一起成长， 以不同方式提供并奉上我们的爱。 门合上了，有封条了， 或许因为工作坊订单不足。 那以后呢？ 或许人类基因根上编码的存在， 会使新的产业产生。 | We grow up with our families and offer our love in different ways. The door is shut and sealed, perhaps because the workshop did not have enough orders. What comes next? Perhaps what is encoded at the roots of human genes will give rise to new trades.
我们重新回到学校， 从学校毕业了，禾苗也为此欢呼。 隐藏在心中的欲望， 在人类意念的巨大球体中， 安住于心中的土茫茫。 | We go back to school and graduate, and the shoots cheer for us. A desire hidden in the heart, within the great sphere of human thought, settles into the wide soil of the heart.
宁静中的我的昼， 黄色的落日，众多湖洼， 慢慢煮爱喝的豆奶。 在租房的日子中， 看看外面郁郁黄翠、竹木茂盛。 | My daytime in stillness, the yellow sunset, lakes and hollows everywhere. Slowly simmer the soy milk I love to drink. In the days of rented rooms, look outside at the thick yellow-green and flourishing bamboo and trees.
饭食的时候，邮者来到我的门前， 跟我说东西到了。 我立在茫茫的那溟那海， 同样的山，幽墨的天。 | At mealtime the post carrier comes to my door and tells me the parcel has arrived. I stand by that boundless dark sea, the same mountains under an ink-dark sky.
府上的天空鸟飞舞， 俺咱据占一处地面，看到了涌波。 有时彷徨，有时推测， 看看脚与外面的雪。 | Birds dance in the sky above the house. We have claimed a spot of ground and seen the waves swell. Sometimes we waver and sometimes we guess, looking at our feet and the snow outside.
屡屡溜溜的呼吸，空气存滋于此。 靠在窗子般的梦门前面挪动脚步， 促进梦样的日子响起与向前移动。 于是有歌声响起，然后又有画。 | Breath slips through again and again, and air lingers and nourishes here. Move your feet by the window-like door of dreams, so the dreamlike days ring out and move forward. Then a song rises, and afterward another picture.
当却看世界沧桑： 何人初见江上月？ 江月何时初照人？ 宽敞时间中看规律的我， 尊重地瞥向美格的交点。 | Look upon the changes of the world: who first saw the moon above the river? When did the river moon first shine upon a person? Looking for patterns in the spaciousness of time, I glance respectfully toward the crossing points of a beautiful grid.
啊啊，叫，回叙述说，回来，嘻嘻。 在水边，从卖米人那里买每个米粒。 回来回座，休息， 听轱辘的朱色。 因为颜色也可以被它的频率吹起飘来， 而被我听到、感知。 | Ah, ah, cry out, return to the telling, come back, hee hee. By the water, buy each grain of rice from the rice seller. Come back to the seat and rest. Listen to the vermilion of the wheel. A color, too, can be lifted by its frequency and drift toward me, to be heard and sensed.
时间在拆与守望中向我奔来。 相对中，欣赏着相似模拟。 看远方元气浩大：昊、耀、火、音、内在、浩、 sol、soleil。 | Time runs toward me amid dismantling and watching. In relation, I admire likeness and imitation. See how vast the vital breath is in the distance: 昊、耀、火、音、内在、浩、sol、soleil.
居住在时间的源头； 水、气流、事情、嘘吹； 俗、通常、序列。 这些都是我从小好奇的词汇所书写的世界。 | Dwelling at the source of time. Water, airflow, affairs, breath. Custom, the usual, sequence. All are a world written by words that have made me curious since childhood.
所谓翻译，就是世界原本是这样， 却被我们理解成为那样。 不论偏颇的冷热， 触到、遇到、找到， 那氲、孕、蕴、晕、云为一。 | What we call translation is the world being one way while we understand it another way. Whatever the slant of heat and cold, touch, encounter and find it: 氲、孕、蕴、晕、云 become one.
物、汝、你、我， 来往相反吗？ 翱飞到天。 唯有完备具全的未来， 或者所追所求的相遇， 晤，见面。 | Things, thou, you, me. Do coming and going run contrary? Soar into the sky. Only a future whole and complete, or the meeting we seek and pursue. To meet, face to face.
文体说明 | A note on genre
这一部分可以称为 | This section can be called
， 即“词汇意识流”。 它不是一般意义上的散文，也不是传统语言学论文， 而是从一个声音出发，借助不同语言的发音、汉字、意象与文化联想， 逐步展开为一篇文学作品。 | . It departs from ordinary prose and conventional linguistic papers. Starting from one sound, it gradually becomes literature through pronunciations across languages, Chinese characters, imagery and cultural associations.
例如： 朗、亮、廊、浪、良、粮、梁、凉、力、量…… 这些词从声音出发，形成画面， 又从画面进入思想，最后组成一种新的语言文学。 | For example, 朗、亮、廊、浪、良、粮、梁、凉、力、量. Starting from sound, these words form images, then pass from images into thought and finally make a new literature of language.
这种文体可以称为： | This genre may be called
（词汇文学）、 | ,
（语义文学）、 | , or
（共通语言文学）。 | .
二、基本信息（三语） | 2. Basic information in three languages
词性: | Part of speech:
三、Historical Etymology · 历史词源（独立层） | 3. Historical etymology (independent layer)
汉语“语言”由“语”与“言”组成。 “语”偏向交流、表达、相互沟通；“言”偏向说出的声音、词语与声明。 | Chinese 语言 is made up of 语 and 言. The former emphasizes communication, expression and exchange. The latter emphasizes uttered sounds, words and statements.
四、Unilanguage 解析 | 4. Unilanguage interpretation
“语”可以理解为人与人之间的交流，也可以联想到“与”。 “与”表示共同、连接、相互。 因此，“语”不仅是说话，也是人与人、人与世界之间的相遇。 | 语 can be understood as communication between people and can evoke 与, meaning togetherness, connection and reciprocity. In this reading, 语 is speech as well as an encounter between people or between people and the world.
“言”代表说出的声音、表达的思想，也可以联想到“阳”。 言如阳光，向外展开，照见内心，也照亮世界。 | 言 represents uttered sounds and expressed thoughts, and can evoke 阳. Like sunlight it extends outward, illuminating our inner lives and the world.
在 Unilanguage 中，language 不是障碍，而是一个可以分析、映射、传递与重建的系统。 | In Unilanguage, language is a system we can analyze, map, transmit and rebuild, a way through a barrier.
五、Author Sound / Symbol Hypotheses · 作者声音／符号假说（独立层） | 5. Author hypotheses about sound and symbols (independent layer)
在 Unilanguage 中，声音不仅具有发音功能，也能够承载文化意象。 English | In Unilanguage, sound can convey cultural imagery as well as pronunciation. In English
，可以与汉语中一系列具有相近声音与意象的词发生联想。 | can evoke a series of Chinese words with related sounds and imagery.
—— 晴朗、明朗，象征清晰表达。 | — clear and bright, an image of clear expression.
—— 光亮、亮丽，象征意义被照亮。 | — light and brilliance, an image of meaning illuminated.
—— 长廊，象征语言连接不同空间。 | — a long corridor, an image of language connecting different spaces.
—— 波浪，象征语言不断向前传播。 | — a wave, an image of language continually spreading.
—— 良善，象征语言承载善意与文明。 | — goodness, an image of language carrying goodwill and civilization.
—— 粮食，象征语言滋养思想。 | — grain, an image of language nourishing thought.
—— 桥梁、津梁，象征跨越人与文化之间的沟渠。 | — a bridge or crossing, an image of reaching across divides between people and cultures.
—— 清凉，象征语言带来安慰与宁静。 | — coolness, an image of language bringing comfort and calm.
—— 语言具有力量，也具有容量，能够承载知识、文化与历史。 | — language has force and capacity to carry knowledge, culture and history.
这些对应并非传统历史词源，也不是已证实的声音规律，而是作者基于声音、意义、空间与文化意象提出的研究材料。 它们保留在 Author Hypothesis / Other Author Notes 层，等待逐对象来源核验与 AI Review。 | These associations are the author’s research material based on sound, meaning, space and cultural imagery. They do not constitute conventional historical etymologies or established sound laws. They remain in Author Hypothesis / Other Author Notes awaiting source verification for each object and AI Review.
六、共通语言规则（Semantic Rules） | 6. Collanguage semantic rules
Language 可以理解为一个不断组织意义的系统。 在 Unilanguage 中，其基本结构可以表示为： | Language can be understood as a system continuously organizing meaning. In Unilanguage its basic structure is represented as:
声音形成方向。 | Sound forms direction.
方向形成空间。 | Direction forms space.
空间组织意义。 | Space organizes meaning.
意义构成语言。 | Meaning constitutes language.
因此，语言不仅是词汇的集合， 更是一种能够编码、传递与重构意义的语义协议 | Language is therefore both a collection of words and a protocol for encoding, transmitting and reconstructing meaning, a
八、相关词 | 8. Related words
← 返回词典 | ← Return to the dictionary
历史阶段、完整候选、控制与校准原因 | Historical stages, all candidates, controls and reasons for calibration
迁移前观察档案（不是当前Featured或词源证据） | Pre-migration archive of observations (historical, not current Featured or etymological evidence)
完整结构化研究记录 | Complete structured research record
具体来源 | Itemized source
Discovery候选完整记录 | Complete discovery records
Stage / Cultural Mappings｜阶段与文化分层 | Historical stages and cultural layers
`),
  "zh-Hans": pairs(`
Language Book · Author: Jinkai Liu | 语言书 · 作者：Jinkai Liu
Common Language · Collanguage’s Composition and Purpose of Lectures | 相通的语言 · Collanguage 写作与讲座的目的
English: | 英语：
Chinese: | 汉语：
French: | 法语：
Language, a system. | 语言，一个系统。
Identity: | 身份：
Source Verification: | 来源核验：
AI Review: | AI 审核：
Status: | 状态：
Confidence: | 置信度：
Package G.2 classification: | G.2 批次分类：
Open the layered LANGUAGE record · 查看 LANGUAGE 分层记录 → | 查看 LANGUAGE 分层记录 →
三、Historical Etymology · 历史词源（独立层） | 三、历史词源（独立层）
五、Author Sound / Symbol Hypotheses · 作者声音／符号假说（独立层） | 五、作者声音／符号假说（独立层）
Sound → Space → Meaning | 声音 → 空间 → 意义
Human | 人
Knowledge | 知识
Universe | 宇宙
Time | 时间
`),
  parts: {
    en: pairs(`
Featured Mapping is optional. Pending 是有效研究状态，不是页面错误。 | Featured Mapping is optional. Pending is a valid research state.
Featured 是编辑选择，不是证据等级。Historical Relation: Not claimed。 | Featured is an editorial choice; evidence grades are independent. Historical Relation: Not claimed.
Research / Evidence · 研究与证据 | Research and evidence
Middle → Modern English · 英语首见14世纪；现代延续 | Middle to Modern English · first attested in English in the 14th century; continues today
古典拉丁语层；约前1世纪至后数世纪；义项首见未核 | Classical Latin layer; roughly the first century BCE through the following centuries; first attestations of individual senses unverified
中世纪；约11–14世纪语言层 | medieval language layer, approximately the 11th to 14th centuries
语言／交流符号系统 | language or a system of signs for communication
舌／语言 | tongue or language
， 可以与汉语中一系列具有相近声音与意象的词发生联想。 | can evoke a series of Chinese words with similar sounds and imagery.
Open the layered LANGUAGE record · 查看 LANGUAGE 分层记录 → | Open the layered LANGUAGE record →
舌 shé为Latin lingua器官／言语多义的Structural-Semantic Candidate。Phonetic Fit = Low（现代参照）；历史音not_evaluated。舌／言／语分层比较，不声称相同演变年表；朗降为Research观察。 | 舌 shé is a structural-semantic candidate for the organ and speech polysemy of Latin lingua. Phonetic Fit is Low for the modern reference and not evaluated historically. 舌, 言 and 语 are compared in separate layers without asserting a shared chronology. 朗 is retained as a research observation.
下列是已冻结的有限检索记录；历史阶段未冻结音值时，现代参照评分不会转入历史音评分。 | These are the frozen, bounded search records. Modern reference ratings are not transferred to historical stages without frozen historical sound values.
现代器官义；言语代称见古籍转引，先秦/汉语料版本待核 | modern organ sense; speech metonymy in mediated classical citations; editions of pre-Qin and Han texts are pending
现代；《说文》等转引可追至汉代释义，原版待核 | modern; mediated references including Shuowen trace the gloss to the Han period, with original editions pending
现代；本轮不据此断定最早书证 | modern; no earliest attestation determined in this review
未核具体纸本版次、原条和页码 | exact print editions, original entries and pages have not been verified
舌器官；代指言语 | tongue as an organ; metonym for speech
说话；说出的话 | speaking; uttered words
话、语言；汉语/英语等构式 | speech or language; constructions such as 汉语 and 英语
文字、书面表达；某语言书面形式 | writing or written expression; the written form of a language
声音清楚响亮；朗读中的修饰义 | clear and resonant sound; modifier sense in reading aloud
狼这种动物 | wolf, the animal
农业／从事农业 | agriculture or farming
表达、交流所用的语言；现代标准翻译 | language used to express and communicate; modern standard translation
器官与行为的转喻不证明共同词源；手语不依赖发声 | metonymy between organ and action does not establish common origins; sign languages do not rely on vocalization
不能把言的字形分析当语言起源证据 | analysis of the written form of 言 is not evidence of the origin of language
不用 yù 告诉义；单字不是现代语言理论的全定义 | excludes the yù reading meaning tell; one character is not a full definition of modern language theory
language 包括没有文字的语言；文并非 lingua 的必经阶段 | language includes unwritten languages; 文 is not an obligatory stage of lingua
手语、低声话语仍是 language；不能从朗读倒推朗=语言 | sign languages and quiet speech are still language; reading aloud does not imply identity between 朗 and language
同样局部近音不产生语言语义 | the same partial sound resemblance does not convey the meaning of language
组命中不支持 speech/language | group membership does not support speech or language
语与言的分析不能机械倒推 Latin 的每一历史阶段；不将声音中心的旧释义用于排除手语 | analysis of 语 and 言 does not project directly onto every Latin stage; earlier sound-centered glosses do not exclude sign languages
langage 的派生和英语借入；现代 French langue 是延续形式，不是现代 English 的母词 | derivation of langage and borrowing into English; modern French langue is a continuation and not the direct source of modern English language
范围包括手语等；不要求文字或响亮发声 | includes sign languages and does not require writing or audible vocalization
同一拉丁词的多义；不假造三个先后年代 | senses of one Latin word; no three dated stages are asserted
圆唇前元音与源词结构不同 | the rounded front vowel differs from the source form
仅鼻尾不足以匹配 | a nasal coda alone does not establish a match
/l/ 与鼻尾近，/æ/ 与 /ɑ/ 不同，余部缺失 | /l/ and the nasal coda are similar, but /æ/ differs from /ɑ/ and the remaining segments are absent
与朗同节段，声调异 | same segments as 朗 with a different tone
l→n 仅组假说，元音亦不同 | l→n is a group hypothesis only, and the vowels also differ
两音节全形不近 | the two-syllable whole forms are not close
是发声品质，不是语言系统 | applies to vocal quality, outside the language-system sense
现代所有 language 的默认译法 | the default translation of every modern use of language
shé 与 lingua/language 没有近似全形 | shé has no whole-form resemblance to lingua or language
各项独立评级，纸本 Pending。 | Tracks are graded independently; print verification is pending.
纸本原条、版次与页码未核者Pending。以下引用沿用已批准研究。 | Unverified original print entries, editions and pages remain pending. The references below come from the approved research.
原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。 | Original ratings, scores, counterexamples and itemized sources are in the archived research sections. The approved freeze governs this batch. Earlier claims retain their historical status.
`),
    "zh-Hans": pairs(`
Entry: Reviewed · Publication: Published · Featured: Candidate · Evidence: 各项独立评级，纸本 Pending。 | 词条状态：已审核 · 发布状态：已发布 · 精选映射：候选 · 证据：分别评级，纸本待核。
Related meaning groups, not a strict dated sequence: TONGUE and SPEECH/LANGUAGE; 舌／语言 → language expression; 语言／交流符号系统 | 相关义群，并非严格的断代顺序：“舌”与“言语／语言”；舌／语言 → 语言表达；语言／交流符号系统
Featured 是编辑选择，不是证据等级。 | 精选表示编辑选择，证据等级独立记录。
chinese_sense: mediated — Approved online / mediated concrete sense; no upgrade during migration. | 汉语义项：间接证据 — 已获批准的在线资料或间接查阅的具体义项。迁移期间未提升证据等级。
chinese_sense: pending — Pending: 未核具体纸本版次、原条和页码 | 汉语义项：待核 — 具体纸本版次、原条和页码未核
Low whole word / Medium initial fragment | 整词为低／词首片段为中
High for lingua 的两义；非现代所有 language 的默认译法 | lingua 两义的语义支持为高；不作为现代 language 所有义项的默认译法
Approved Editorial Freeze | 已批准的编辑冻结记录
原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。 | 原有评级、评分、反例及逐项来源见本页各折叠研究章节。本批以已批准的冻结资料为准，旧主张保留历史身份。
Standard Translation: | 通用译义：
Featured Mapping: | 精选映射：
Structural-Semantic Candidate · Candidate · Phonetic Fit = Low; historical sound not_evaluated | 结构语义候选 · 候选 · 现代语音吻合度低；历史音未评估
Featured source unit: | 精选来源单位：
Research / Evidence | 研究与证据
Sources / References | 来源与参考
Discovery候选完整记录 | 发现层候选完整记录
Meaning: | 词义：
Semantic: | 语义：
Phonetic: | 语音：
Group: | 分组：
Priority: | 优先级：
Counterevidence: | 反证：
Historical Relation: Not claimed | 历史关系：未主张
Mainland: Pending: | 大陆纸本待核：
Chinese Mapping: | 中文映射：
Chinese layer: | 汉语层：
Source unit: | 来源单位：
Source refs: | 参考来源：
Modern Mandarin | 现代普通话
Historical pronunciation not_evaluated; modern reference Low. | 历史音未评估；现代参照为低。
Approved Freeze source | 已批准冻结记录的来源
comparison_inference: lead — Editorial comparison; previous qualitative levels and unvalidated component scores remain in original Research fields. | 比较推论：线索 — 编辑比较；旧定性评级及未验证的分项分数保留在原研究字段。
High for SPEECH; Medium for abstract language system | 言语义高；抽象语言系统义中
Medium limited; Low for all communication | 限定范围内为中；涵盖所有交流时为低
Source-backed | 有来源支持
Not Reviewed | 未审核
Historical Claim | 历史主张
Author Hypothesis | 作者假说
Untested / Needs Verification | 未检验／待核
semantic_only | 仅语义
`),
  },
};
