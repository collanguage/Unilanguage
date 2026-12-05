import { phrasePairs as pairs, lexicalCopy, lexicalParallel } from "./reader-lexical-copy-tools.mjs";

export const abandonCopy = lexicalCopy("ABANDON", {
  parallel(html, zh) {
    const pairedEvidence = [...html.matchAll(/<p>(Whole-word mapping:|Compare the \/b\/|Bandon means POWER\/AUTHORITY;)([^<>]+)<\/p>\s*<p lang="zh-Hans">([^<>]+)<\/p>/g)];
    let body = html.replace(/(<p>)(Whole-word mapping:|Compare the \/b\/|Bandon means POWER\/AUTHORITY;)([^<>]+)<\/p>\s*<p lang="zh-Hans">([^<>]+)<\/p>/g,
      (_, open, prefix, en, chinese) => open + (zh ? chinese : prefix + en) + "</p>");
    if (zh) {
      for (const [, prefix, en, chinese] of pairedEvidence) body = body.replaceAll(prefix + en, chinese);
    }
    return lexicalParallel(body, zh)
      .replace(/(<p\b[^>]*>)([^<>]+) · ([\p{Script=Han}][^<>]*[。！？])<\/p>/gu,
        (node, open, en, chinese) => /[.!?]$/.test(en) ? open + (zh ? chinese : en) + "</p>" : node)
      .replace(/(<p>)([^<>]+)<\/p>\s*<p lang="zh-Hans">([①-⑦][^<>]+)<\/p>/g,
        (_, open, en, chinese) => open + (zh ? chinese : en) + "</p>")
      .replace(/(<summary>Original Author Hypothesis[^<]*<\/summary>)/,
        "$1<p class=\"boundary\">" + (zh ? "以下为作者原始笔记，旧拆分并非当前词源结论。" :
          "English translation of the author’s raw note. Earlier segmentations are preserved as research provenance.") + "</p>");
  },
  en: pairs(`
旁：放到一旁，抛弃。 | Literary rendering: 旁 — to put aside, to leave behind.
放弃／抛弃／离弃；依语境亦译遗弃 | give up, forsake or leave; abandon in the sense of deserting as context requires
abandon，放弃。甭 beng。ban 与甭同音。 | abandon: give up. 甭 beng. ban and 甭 are homophonous in the original author’s observation.
abandon，放弃。甭beng。ban与甭同音 | abandon: give up. 甭 beng. ban and 甭 are homophonous in the original author’s observation.
2026-09-07 作者补充全文（保留词义／拆分／拼写；仅去除界面 Search 与 HTML 格式）： | Full author addendum, 2026-09-07. Meanings, segmentations and spellings are preserved, with only the Search interface and HTML formatting removed.
英語 | English
法語 | French
漢語 | Chinese
abandon [ə&#x27;bændən] v. 放弃 [&lt;法语] | abandon [ə&#x27;bændən], verb, give up [&lt; French]
abandonment [ə&#x27;bændənmənt] n. 抛弃 [&lt;法语] | abandonment [ə&#x27;bændənmənt], noun, desertion [&lt; French]
ban [bæn] v. 禁止 [&lt;法语] | ban [bæn], verb, prohibit [&lt; French]
banal [banal] a. 一般的，平凡.般。可以对应般ban | banal [banal], adjective, ordinary or commonplace. Could correspond to 般 ban.
band n. 一帮，一伙 | band, noun, a group or gang
abandonner [abandonner] v. 抛弃 | abandonner [abandonner], verb, abandon
ban v. 禁止。可以用甭beng这个字代表。 | ban, verb, prohibit. It can be represented by 甭 beng.
donner v. 送。用捅tong字对应，给谁的意思，捅钱。 | donner, verb, give. Compare 捅 tong, in the sense of giving to someone, as in 捅钱.
甭【beng】v. 用法语ban禁止对应，英语ban禁止对应。 | 甭 [beng], verb. Compare French ban and English ban in the sense of prohibit.
旁【pang】n. 旁边的旁字变成使动的用法，放到一旁，抛弃。与法语ban禁止对应，英语ban禁止对应。这里给一个可能性而已。 | 旁 [pang], noun. The 旁 in 旁边 is given a causative reading, put aside or abandon. Compare French ban and English ban, prohibit. This is only a possibility.
捅【tong】v. 给的意思。与法语donner给字对应，与英语donate给予对应。 | 捅 [tong], verb, give. Compare French donner “give” and English donate “give.”
动【dong】v. | 动 [dong], verb.
备注：为什么这里分开ban而不是band，因为这个词从法语来，法语里面没有band这个词，是bande包扎。法语中有ban禁止，interdict禁止。法语donner，给的意思。合起来就是禁止给=放弃。如果仅仅从英语角度也可以有这样的解释：a- [a] pref. 没有的意思，用罢ba字对应。band [band] n. 帮伙。不过仅仅是记忆方便这样说，因为这个词从法语而来最后还是从法语角度介绍为好。现在考虑abadon这个词 | Note: Why divide out ban rather than band? The word comes from French, where the form is bande, bandage, rather than band. The note gives French ban and interdict as “prohibit,” and donner as “give.” Together they suggest “prohibit giving” equals “abandon.” A reading from English alone could instead take a- [a] as a prefix of absence, matched with 罢 ba, and band [band] as a group. That is just a memory aid. Since the word is from French, it is better to present it from the French perspective. Now consider the word abadon.
`),
  "zh-Hans": pairs(`
CNRTL identifies bandon as power/authority. Do not assign RELEASE to this root. | CNRTL 将 bandon 释为权力／支配；此处不将释放义归给该词根。
The phrase places something at another’s disposal; this is a relation of authority, not simply the act of handling it. Old French a bandon and Anglo-French a bandun are source forms; À is a normalized display. | 短语表示将某物交由他人权力支配，不仅是处理动作。古法语 a bandon 和盎格鲁法语 a bandun 为来源形式；À 为规范化展示。
The display abbreviates a family including the noun abandon/abandun. CNRTL derives the verb from abandon and records release of a rein around 1100 and leaving entirely from the 12th century. These overlapping senses prevent treating TRANSFER then RELEASE as a proven chronological ladder. | 此处简示包括名词 abandon／abandun 的词族。CNRTL 将该动词追溯到 abandon，记录约 1100 年的松开缰绳义和 12 世纪起的完全离开义。义项重叠，未形成已验证的“交付再释放”顺序。
Middle English abandounen, attested in the 14th century, was borrowed through Anglo-French abanduner. Modern meanings include relinquishing an interest and withdrawing support. The later English noun is separate. | 中古英语 abandounen 在 14 世纪有书证，经盎格鲁法语 abanduner 借入。现代义包括放弃利益及撤回支持；较晚的英语名词单独处理。
Mapping Level C · Cognitive / Medium interpretive confidence. This grades the clarity of a memory bridge, not evidence of cognacy. · 评价认知桥的可理解性，不评价同源真实性。 | 映射层级 C · 认知层面／解释置信度中。评价认知桥的可理解性，不评价同源证据。
Map the semantic development, not merely the modern translation. | 映射语义发展过程，并保留现代译义。
Find the historically meaningful unit first; map to Chinese second. | 先定有历史意义的单位，再作汉语映射。
Whole-word mapping · 整词映射 · LET GO / RELEASE → 放 · b ↔ f Candidate · Phonetic-Semantic Candidate · Low confidence | 整词映射 · 松开／释放 → 放 · b ↔ f 音义候选 · 低置信度
Consonant-group fit: b ↔ b, within predicted b-p-m-f group at label level. | 辅音组适配度：b ↔ b，在标签层属于预测的 b-p-m-f 组。
Historical pronunciation evidence: Pending; Pinyin b /p/ distinction recorded. | 历史读音证据待核，已记录拼音 b 与音值 /p/ 的区别。
Overall confidence: Low. Historical Relation: Not claimed. | 总体置信度低，未主张历史关系。
Large samples · counterexamples · matched/random controls · etymological-family deduplication. No results yet. | 大样本 · 反例 · 匹配／随机对照 · 词源家族去重。暂无结果。
give up; leave or withdraw support, depending on context | 放弃、离开或撤回支持，按语境区分。
Old French phrase; exact interval not assigned | 古法语短语；未指定确切时代范围
Phrase encodes disposal under another’s authority. | 短语表达任他人权力支配的处置关系。
Release of a rein c.1100; leaving from 12th century; overlapping senses | 约 1100 年有松开缰绳义；12 世纪起有离开义；义项重叠
Abbreviated family through noun abandon/abandun; not a direct dated sense ladder. | 经名词 abandon／abandun 的词族略图，并非直接分期义项阶梯。
attested 14th century; modern senses compared | 14 世纪有书证；比较现代义项
Through Anglo-French abanduner; intermediates summarized, not omitted evidence. | 经盎格鲁法语 abanduner 借入；中间阶段作简要说明，证据仍保留。
Meaning-first semantic support independent of initial b; historical French sound Pending. | 先凭词义提供语义支持，与 b 起音独立。法语历史音待核。
`),
  parts: {
    en: pairs(`
This grades the clarity of a memory bridge, not evidence of cognacy. · 评价认知桥的可理解性，不评价同源真实性。 | This grades the clarity of a memory bridge, separate from evidence of cognacy.
说文新附 glosses 辦 as exert effort (致力), not authority. | The new supplement to the Shuowen glosses 辦 as exert effort (致力), distinct from authority.
历史词形与义项保留边界；箭头概括语义发展，不是五个严格递进的首见年代，不推导汉语同组路径。 | Historical forms and senses remain distinct. The arrows summarize semantic development and do not establish five successive dates of first attestation or a Chinese same-group sequence.
Mapping Level C · Cognitive / Medium interpretive confidence. This grades the clarity of a memory bridge, not evidence of cognacy. · 评价认知桥的可理解性，不评价同源真实性。 | Mapping Level C · cognitive, Medium interpretive confidence. The grade is for the clarity of a mnemonic bridge and does not rate cognacy.
沿用整词 LET GO / RELEASE → 放的编辑选择（Low）。声音只比较 abandon 词中 /b/ 与 fàng 起音；不是整词同音，也不涵盖全部现代义。历史 bandon 的权力义另列。 | The editorial selection LET GO / RELEASE → 放 remains for the whole word at Low confidence. Sound comparison is limited to medial /b/ in abandon and the initial in fàng, and does not assert whole-word homophony or cover all modern senses. The historical authority sense of bandon is listed separately.
办是处理／办理，和 bandon 的权力义仅间接相关；古法语声音仍 Pending。同组标签不能补强语义。 | 办 means handle or deal with and is only indirectly related to the authority sense of bandon. Old French sound remains pending; group membership cannot strengthen the semantic fit.
按权力义选择，不因 b 起音而强选。 | Selected for the authority sense, independent of an initial b.
标准翻译、候选映射、历史关系和主动联系独立定级。 | Standard translation, candidate mapping, historical relation and Active Association are graded separately.
编辑评分，不是科学测量；同组不能补足语义不匹配。 | The grades are editorial rather than measurements. Group membership cannot remedy a semantic mismatch.
`),
    "zh-Hans": pairs(`
This grades the clarity of a memory bridge, not evidence of cognacy. · 评价认知桥的可理解性，不评价同源真实性。 | 评价认知桥的可理解性，不评价同源真实性。
Mapping Level C · Cognitive / Medium interpretive confidence. | 映射层级 C · 认知层面／解释置信度中。
POWER/AUTHORITY · High semantic fit · Selected for meaning, independent of initial b.｜按权力义选择，不因 b 起音而强选。 | 权力／支配 · 语义吻合度高 · 按权力义选择，与 b 起音独立。
Experimental editorial assessment, not measured scientific scores. Group membership does not repair a semantic mismatch.｜编辑评分，不是科学测量；同组不能补足语义不匹配。 | 实验性的编辑评估，未取得科学测量分数；同组不能补足语义不匹配。
Old French phrase · Old French phrase; exact interval not assigned | 古法语短语 · 未指定确切时代范围
Old French → French · Release of a rein c.1100; leaving from 12th century; overlapping senses | 古法语 → 法语 · 约 1100 年有松开缰绳义，12 世纪起有离开义，两义重叠
related_family from a-bandon: Abbreviated family through noun abandon/abandun; not a direct dated sense ladder. | 与 a-bandon 同词族：经名词 abandon／abandun 的词族略图，并非逐义断代序列。
borrowing from abandonner: Through Anglo-French abanduner; intermediates summarized, not omitted evidence. | 借自 abandonner：经盎格鲁法语 abanduner 借入；中间阶段简述，来源证据保留。
Meaning-first semantic support independent of initial b; historical French sound Pending. | 先凭词义提供语义支持，与 b 起音独立。法语历史音待核。
English medial /b/ vs Mandarin initial /f/: voicing and manner/place differ. | 英语词中 /b/ 对普通话词首 /f/：清浊、发音方法及部位有别。
POWER / AUTHORITY / CONTROL | 权力／权威／支配
POWER / AUTHORITY → DISPOSAL → GIVE OVER → LET GO → GIVE UP | 权力／支配 → 任其处置 → 交付 → 松开 → 放弃
GIVE OVER / leave to another’s disposal; RELEASE / LET GO; LEAVE | 交付／任他人处置；释放／松开；离开
GIVE UP / LEAVE / DESERT | 放弃／离开／遗弃
at someone’s power/disposal — DISPOSAL RELATION | 由某人支配／任其处置 — 处置关系
CONTROL / DISPOSAL → RELEASE → PUT ASIDE → LEAVE/GIVE UP | 支配／处置 → 释放 → 搁在一旁 → 离开／放弃
Consonant-group fit: | 辅音组适配：
Historical pronunciation evidence: | 历史读音证据：
Overall confidence: Low. | 总体置信度低。
Planned / Not run | 已规划／未运行
Source unit: abandon; sound test restricted to medial /b/ | 来源单位：abandon；声音比较限词中 /b/
`),
  },
});
