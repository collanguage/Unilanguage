import {markProtocolScriptLeaves} from "./reader-protocol-editions.mjs";
// Reader editions of protocol/protocol.sound.html. Its original body is
// retained separately by the publication build.
const soundChapterSource = `
<article lang="en" data-reader-copy>
  <header class="hero"><p class="eyebrow">Protocol Book · Chapter 01</p><h1>Sound Protocol</h1><p class="subtitle">Sound structure</p></header>
  <section class="section"><h2>Sound</h2>
    <p>Sound is vibration perceived by living beings. In physics, sound is a mechanical wave. In language, it is a primary medium through which speech becomes perceptible.</p>
    <p>In Unilanguage, sound is a physical phenomenon and one of the earliest forms of information that can be perceived before meaning emerges.</p>
  </section>
  <section class="section"><h2>Protocol position</h2><p class="formula">Sound → Space → Time → Meaning → Language → Human → Knowledge</p></section>
  <section class="section"><h2>Semantic rules</h2>
    <h3>Vibration</h3><p>Sound begins as physical vibration moving through a medium.</p>
    <h3>Perception</h3><p>A vibration becomes sound in experience when a listener can perceive it.</p>
    <h3>Memory</h3><p>Memory compares present sound with earlier patterns and contexts.</p>
    <h3>Mapping</h3><p>Phonetic resemblance may motivate a testable comparison, but does not by itself prove a historical relation.</p>
  </section>
  <section class="section"><h2>Evidence boundaries</h2>
    <ol><li>Document established phonetic and historical facts separately.</li><li>Label cross-language sound comparisons as proposed mappings.</li><li>Record alternative explanations and limitations.</li><li>Treat sound symbolism and deep-history proposals as hypotheses.</li></ol>
    <p class="boundary">Homophony can prompt investigation. It cannot establish a conclusion on its own.</p>
  </section>
  <section class="section"><h2>Related pages</h2>
    <p><a href="protocol.space.html">Space Protocol</a> explains the field in which sound is located and propagated.</p>
    <p>The <a href="../words/sound.html">SOUND Language Book entry</a> preserves the extended literary and lexical discussion.</p>
    <p>Evaluate sound comparisons in relation to meaning, context and evidence status. Resemblance alone does not establish a claim.</p>
    <p><a href="../hypothesis-lab.html">Browse sound research by letter in the Hypothesis Lab</a></p>
    <p><a href="../protocol.html">Back to the Protocol Index</a></p>
  </section>
</article>
<article lang="zh-Hans" data-reader-copy>
  <header class="hero"><p class="eyebrow">协议书 · 第一章</p><h1>声音协议</h1><p class="subtitle">声音结构 · 简体中文译文</p></header>
  <section class="section"><h2>声音</h2>
    <p>声音是生物能感知的振动。在物理学中，声音是机械波。在语言中，声音是使言语可被感知的主要媒介之一。</p>
    <p>在 Unilanguage 中，声音既是物理现象，也是意义出现之前最早可以被感知的信息形式之一。</p>
  </section>
  <section class="section"><h2>协议位置</h2><p class="formula">声音 → 空间 → 时间 → 意义 → 语言 → 人 → 知识</p></section>
  <section class="section"><h2>语义规则</h2>
    <h3>振动</h3><p>声音始于在介质中传播的物理振动。</p>
    <h3>感知</h3><p>振动被听者感知时，才成为经验中的声音。</p>
    <h3>记忆</h3><p>记忆把当下声音与既有模式和语境进行比较。</p>
    <h3>映射</h3><p>语音相似可以成为可检验比较的起点，本身不足以证明历史关系。</p>
  </section>
  <section class="section"><h2>证据边界</h2>
    <ol><li>分别记录已确立的语音事实和历史事实。</li><li>将跨语言语音比较标注为拟议映射。</li><li>记录其他可能的解释和局限。</li><li>将声音象征和远期历史提案作为假说处理。</li></ol>
    <p class="boundary">同音可以提供调查线索，单凭同音无法得出结论。</p>
  </section>
  <section class="section"><h2>相关页面</h2>
    <p><a href="protocol.space.html">空间协议</a>说明声音定位和传播的空间。</p>
    <p><a href="../words/sound.html">语言书 SOUND 词条</a>保留了更完整的文学和词汇讨论。</p>
    <p>评估声音比较时，应结合意义、语境和证据状态。相似性本身不足以确立主张。</p>
    <p><a href="../hypothesis-lab.html">在假说实验室按字母浏览声音研究</a></p>
    <p><a href="../protocol.html">返回协议目录</a></p>
  </section>
</article>`;

export const soundChapter = soundChapterSource.replace(/(<article lang="en" data-reader-copy>)([\s\S]*?)(<\/article>)/, (_, open, body, close) => open + markProtocolScriptLeaves(body) + close);
