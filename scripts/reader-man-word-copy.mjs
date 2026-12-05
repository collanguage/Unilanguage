const pairs = text => text.trim().split("\n").map(row => row.split(" | "));
const parallelLabels = /^(?:<strong>[^<]+<\/strong>\s*)?/;

export const manCopy = {
  title: ["MAN reading edition", "MAN 词条阅读版"],
  parallel(html, zh) {
    return html.replace(/<div class="pair">\s*<div><p class="label">(English(?: definition)?)<\/p>([\s\S]*?)<\/div>\s*<div lang="zh-Hans">([\s\S]*?)<\/div>\s*<\/div>/g,
      (_, label, english, chinese) => '<div class="pair"><div>' + (zh ? chinese : '<p class="label">' + label + "</p>" + english) + "</div></div>")
      .replace(/(<p\b[^>]*>)([\s\S]*?)(<\/p>)/g, (node, open, prose, close) => {
        const sides = prose.split(/(?<=[.!?;]) · (?=(?:<span lang="zh-Hans">|[\p{Script=Han}“]|94\/100 是))/u);
        if (sides.length !== 2 || !/[。；]/.test(sides[1])) return node;
        const label = sides[0].match(parallelLabels)[0];
        const chinese = sides[1].replace(/^<span lang="zh-Hans">([\s\S]*)<\/span>$/, "$1");
        return open + (zh ? label + chinese : sides[0]) + close;
      })
      .replace(/(<strong>Provisional, illustrative and not statistically calibrated\.<\/strong>[^<]+) · <span lang="zh-Hans">([\s\S]+?)<\/span>/,
        (_, en, chinese) => zh ? chinese : en)
      .replace(/>([^<>]+)</g, (node, text) => {
        const parts = text.trim().split(" · ");
        if (parts.length === 3 && parts[0] === "Research archive" && /\p{Script=Han}/u.test(parts[2])) {
          return ">" + (zh ? "研究存档 · " + parts[2] : parts[0] + " · " + parts[1]) + "<";
        }
        if (parts.length === 2 && /^(?:[\p{Script=Han}]|man ↔ 男 暂定)/u.test(parts[1])) return ">" + parts[zh ? 1 : 0] + "<";
        return node;
      })
      .replace('aria-label="Language Book navigation"', 'aria-label="' + (zh ? "语言书导航" : "Language Book navigation") + '"');
  },
  en: pairs(`
中文 | Chinese
汉字历史记录 | Historical record in Chinese writing
“男”在汉语文字传统中表示男性，并有儿子、爵位等历史义项；“氓”以 | 男 denotes a male in the Chinese written tradition and also has historical senses including son and a title of nobility. The reading
表“民、百姓”等义，以 | of 氓 denotes people or commoners, while
主要见于“流氓”。这些属于各自可追踪的汉语历史与用法。 | occurs mainly in 流氓. Each has a traceable history and usage within Chinese.
参考： | References:
“男”通常按句法译为 male、man、boy 或 son；“氓”应按具体读音与语境译为 common people、subject、ruffian 等，不能因为近音而统一译为 man。 | Depending on syntax, 男 generally translates as male, man, boy or son. Translate 氓 according to its reading and context, for example common people, subject or ruffian. Similar sound does not make man a general translation.
“氓”在“氓之蚩蚩”等古典语境中须按具体注释理解为民／百姓；“流氓”的 máng 读音与现代词义则属于另一层。 | In classical contexts such as “氓之蚩蚩”, interpret 氓 as people or commoners according to the commentary. The reading máng in 流氓 and its modern sense belong to a separate layer.
当前模型、证据与 Pending | Current model, evidence and pending checks
Research / Evidence｜研究与证据 | Research and evidence
Diachronic Stage Mappings｜重要阶段 | Diachronic stage mappings
Historical Relation · 历史关系：Unknown / Unproven · 未知／未证。 | Historical relation: unknown or unproven.
Mapping Score v0.2 · Experimental Result · 实验结果 | Mapping Score v0.2 · experimental result
02 · Supporting Case · 辅助案例 | 02 · Supporting case
03 · Cultural / Philosophical Association · 文化／哲学关联 | 03 · Cultural or philosophical association
Human Protocol · 人类协议 · planned / 待建 | Human protocol · planned
Man / male / human translation case · planned · man／male／human 翻译案例待建 | Man / male / human translation case · planned
Mapping Score 与 Evidence Profile 是两个分开的输出。 | Mapping Score and Evidence Profile are separate outputs.
迁移前摘要：已被当前分层结论取代，非当前 Featured | Pre-migration summary superseded by the current layered assessment
映射等级不等于历史同源的确定程度。 | Mapping strength is independent of certainty about historical cognacy.
完整结构化研究记录 | Complete structured research record
`),
  "zh-Hans": pairs(`
Language Book · Author: Jinkai Liu | 语言书 · 作者：Jinkai Liu
Historical Relation · 历史关系：Unknown / Unproven · 未知／未证。 | 历史关系：未知／未证。
Mapping Score v0.2 · Experimental Result · 实验结果 | 映射评分 v0.2 · 实验结果
01 · Discovery · 发现 | 01 · 发现
02 · Supporting Case · 辅助案例 | 02 · 辅助案例
03 · Cultural / Philosophical Association · 文化／哲学关联 | 03 · 文化／哲学关联
Human Protocol · 人类协议 · planned / 待建 | 人类协议 · 待建
Man / male / human translation case · planned · man／male／human 翻译案例待建 | man／male／human 翻译案例待建
Whole-word Phonetic-Semantic Candidate · Candidate; semantic and phonetic evidence independently graded | 整词音义候选 · 语义与语音证据独立评级
English historical record | 英语词史记录
English | 英语
continues Middle English and Old English | 延续中古英语和古英语形式
, with cognates across Germanic languages. This is an independently documented English/Germanic history. | ，日耳曼诸语中有同源词。这段英语及日耳曼语词史有独立文献记录。
Provisional, illustrative and not statistically calibrated. | 暂定、示范性、尚未完成统计校准。
A — Strong Mapping · 94 / 100 | A 级强映射 · 94／100
Core case: man /mæn/ ↔ 男 nán | 核心案例：man /mæn/ ↔ 男 nán
MAN / MALE ↔ 男 | 人／男性 ↔ 男
HUMAN CATEGORY → MALE MEMBER | 人类范畴 → 男性成员
High in ordinary bilingual glossing | 普通双语释义中的有效性高
person / people ↔ common people | 人 ↔ 百姓
Provisional demonstration for man ↔ 男 · man ↔ 男 暂定示范评分 | man ↔ 男 暂定示范评分
Mapping Score and Evidence Profile are separate outputs. | 映射评分与证据档案分别记录。
Multiple mapping dimensions converge | 多个映射维度汇合
Different question, different evidence | 不同研究问题需要不同证据
Many m/n forms are unrelated | 许多 m／n 形式没有关联
Pre-registered multilingual comparison | 预注册多语言比较
English → Chinese | 英语 → 汉语
中文 → English | 汉语 → 英语
→ 男人／男子 when adult male is intended; → 人／人类 only when context clearly supports the broader human sense. The Collanguage mapping | 表示成年男性时译为男人／男子；仅在语境明确支持泛指时译为人／人类。Collanguage 映射
explains structure; it does not override context. | 用于解释结构，实际译法仍依语境。
Core mapping | 核心映射
Boundary case | 边界案例
Here the male-human sense is direct. | 此处直接表示成年男性。
References: | 参考：
Retained to explain semantic development; no Chinese search selected. | 保留以解释语义发展；未选定汉语搜索。
Existing comparison has research value; no new candidate search. | 既有比较有研究价值；未搜索新候选。
sense_continuation from OLD-ENGLISH: Inherited via Middle English. Male and generic-person senses overlap historically; not a simple replacement. | 延续自 OLD-ENGLISH：经中古英语继承。男性义和泛指人义在历史上重叠，未发生简单替换。
Both initials are nasals but differ in place; vowel differs; modern /n/ coda overlaps. No regular historical correspondence established. | 两个声母均为鼻音，但发音部位和元音不同，现代韵尾同为 /n/。尚未确立规则性历史音变对应。
`),
  parts: {
    en: pairs(`
Featured 是编辑选择，不是证据等级。Historical Relation: Not claimed。 | Featured is an editorial choice. Evidence grades are independent. Historical Relation: Not claimed.
迁移前研究档案：旧 Featured、合并评分及假说不代表当前结论；请以页首和当前模型为准。 | Pre-migration research archive. See the header and current model for the current assessment. The earlier Featured choices, aggregate scores and hypotheses remain historical.
man ↔ 男 nán 比较现代男性义；语义强于声音。M–N 是独立待验证假说，不归入 b-p-m-f 或 d-t-n-l。 | man ↔ 男 nán compares modern male senses. The semantic match is stronger than the sound match. M–N is a separate, unverified hypothesis outside b-p-m-f and d-t-n-l.
男性义语义匹配强于声音；男本身不自动编码成年，也不对应所有泛指人类语境。 | For the male sense, semantic support exceeds phonetic support. 男 does not by itself encode adulthood or cover every generic-human context.
原有评级、评分、反例及逐项来源见本页各折叠研究章节；本批按已批准 Freeze 校准；旧主张不代表当前证据等级。 | Original ratings, scores, counterexamples and sources appear in the archived research sections. The approved freeze governs this batch, and older claims retain their historical status.
`),
    "zh-Hans": pairs(`
Chinese Mapping: Not selected | 中文映射：未选定
Chinese Mapping: Candidates recorded | 中文映射：已记录候选
/m/ bilabial vs /n/ alveolar | 双唇音 /m/ 与齿龈音 /n/
one syllable each | 各一个音节
Featured 是编辑选择，不是证据等级。 | 精选表示编辑选择，证据等级独立记录。
Standard Translation: | 通用译义：
Featured Mapping: | 精选映射：
Featured source unit: | 精选来源单位：
Stage candidate: | 阶段候选：
Research / Evidence｜研究与证据 | 研究与证据
Diachronic Stage Mappings｜重要阶段 | 历时阶段映射
Semantic: direct | 语义：直接
Phonetic: weak | 语音：弱
Historical Relation: Not claimed | 历史关系：未主张
Semantic Fit: direct (High) | 语义吻合度：直接（高）
Phonetic Fit: weak (Low) | 语音吻合度：弱（低）
Chinese layer: | 汉语层：
Modern Mandarin reference; historical attestations remain in Research | 现代普通话参照；历史书证仍见研究层
Modern Mandarin | 现代普通话
Source unit: | 来源单位：
Source refs: | 参考来源：
candidate / shortlisted | 候选／入围
Old English, approximately 450–1150; sense-specific first attestations Pending | 古英语，约 450–1150 年；分义项的最早书证待核
modern /n/ shared; historical Chinese -m is a different layer | 现代共享 /n/；汉语历史 -m 属于另一层
adult male human; generic human uses recorded separately | 成年男性；泛指人用法另行记录
chinese_sense: mediated — Existing entry’s scoped dictionary/platform evidence; original print edition audit unchanged. Migration is not new verification. | 汉语义项：间接证据 — 沿用既有词条限定范围内的词典／平台证据；原纸本审核状态不变。迁移没有新增核验。
comparison_inference: lead — Editorial comparison; previous qualitative levels and unvalidated component scores remain in original Research fields. | 比较推论：线索 — 编辑比较；原定性等级及未经验证的分项分数留在原研究层。
chinese_sense: pending — Mainland print dictionary specific edition/entry Pending; no page or quotation asserted. | 汉语义项：待核 — 大陆纸本词典版次及条目待核，未断言页码或引文。
Migration baseline: | 迁移基线：
Both initials are nasals but differ in place; vowel differs; modern /n/ coda overlaps. No regular historical correspondence established. | 两者声母都是鼻音，发音部位不同，元音也有差异；现代韵尾同为 /n/。尚未确立规律性历史音变对应。
prosody: English stress is not Mandarin second tone | 韵律：英语重音与普通话阳平分开比较
`),
  },
};
