/* Unilanguage research workbench: local-only candidate records, not evidence adjudication. */
(function () {
"use strict";
const SETS = [
  {
    "id": "v2-apply",
    "v": 2,
    "k": "apply",
    "zh": "PLY 词群与 lai 音字群",
    "en": "PLY group and lai-sound group",
    "left": [
      "apply",
      "appliquer",
      "imply",
      "impliquer",
      "comply",
      "compliance",
      "ply",
      "liable"
    ],
    "right": [
      "来",
      "赖",
      "徘徊",
      "待",
      "泛",
      "滥",
      "烂"
    ],
    "links": [
      {
        "left": "apply",
        "right": "赖",
        "type": "sound",
        "note": "待检的辅音联想 / Unverified sound association",
        "origin": "editor-example"
      },
      {
        "left": "liable",
        "right": "赖",
        "type": "contrast",
        "note": "形似不等于 ply 词族 / Similarity is not membership in the ply family",
        "origin": "editor-example"
      }
    ],
    "source": "compliance遵守，imply意味，apply用于，ply层，赖lai，徘徊pai，待dai；implement完成；liable责任；lier谎言",
    "analysisZh": "TLFi 记录 appliquer 的使用义及 impliquer 的包含/后果义；比较关系操作。lier 是系住，不是说谎；liable 不属 ply 词形。汉字映射待检。",
    "analysisEn": "TLFi attests early appliquer use and impliquer consequence/containment. Compare relational operations; lier means bind, not lie; liable is not a ply form. Chinese mappings remain untested.",
    "memberLanguages": {
      "apply": "EN",
      "appliquer": "FR",
      "imply": "EN",
      "impliquer": "FR",
      "comply": "EN",
      "compliance": "EN",
      "ply": "EN",
      "liable": "EN"
    }
  },
  {
    "id": "v2-constitute",
    "v": 2,
    "k": "constitute",
    "zh": "构成词群与 ti 字群",
    "en": "Constitution and ti character set",
    "left": [
      "constitute",
      "institute"
    ],
    "right": [
      "体",
      "题",
      "替",
      "剔",
      "蹄",
      "弟",
      "递",
      "帝",
      "第",
      "提",
      "梯"
    ],
    "links": [
      {
        "left": "constitute",
        "right": "体",
        "type": "meaning",
        "note": "组成与整体的概念比较 / Composition and whole",
        "origin": "editor-example"
      },
      {
        "left": "constitute",
        "right": "蹄",
        "type": "contrast",
        "note": "同音字义项不同 / Divergent character meaning",
        "origin": "editor-example"
      }
    ],
    "source": "constitute构成，institute，同音字集合",
    "analysisZh": "比较设立及组成，汉字同音集合是独立假说。",
    "analysisEn": "Compare setting up and composition; phonetic set is a separate hypothesis.",
    "memberLanguages": {
      "constitute": "EN",
      "institute": "EN"
    }
  },
  {
    "id": "v2-montage",
    "v": 2,
    "k": "montage",
    "zh": "装配及上升字群",
    "en": "Assembly and upward-motion groups",
    "left": [
      "montage",
      "monter",
      "install"
    ],
    "right": [
      "堆",
      "队",
      "对",
      "敦",
      "隆",
      "龙",
      "陇",
      "垄",
      "窿",
      "莽",
      "满",
      "茫"
    ],
    "links": [
      {
        "left": "montage",
        "right": "堆",
        "type": "meaning",
        "note": "物体组合的候选关联 / Candidate assembly association",
        "origin": "editor-example"
      }
    ],
    "source": "montage，install，堆队对敦，隆起龍陇垄砻窿，莽蟒漫砖满茫朦朦们民",
    "analysisZh": "装配与向上运动需区分；汉字集合另做音韵检验。",
    "analysisEn": "ASSEMBLY and upward motion are distinct; the Chinese sets need independent phonological tests.",
    "memberLanguages": {
      "montage": "EN / FR",
      "monter": "FR",
      "install": "EN"
    }
  },
  {
    "id": "v2-sign",
    "v": 2,
    "k": "sign",
    "zh": "标记、点火与心火",
    "en": "Signs, ignition and 心火",
    "left": [
      "sign",
      "signal",
      "signe",
      "signaler",
      "ignite",
      "ignition"
    ],
    "right": [
      "心",
      "火",
      "信",
      "薪"
    ],
    "links": [
      {
        "left": "signal",
        "right": "信",
        "type": "meaning",
        "note": "作为信号概念比较 / Signal concept",
        "origin": "editor-example"
      },
      {
        "left": "ignition",
        "right": "火",
        "type": "meaning",
        "note": "点火的概念 / Ignition concept",
        "origin": "editor-example"
      },
      {
        "left": "sign",
        "right": "薪",
        "type": "sound",
        "note": "音近联想，非词源证明 / Sound association, not etymology",
        "origin": "editor-example"
      }
    ],
    "source": "心火四笔划，sign，ignite，xin；ignition点火，火意味信号；signaler报告；consigné命令",
    "analysisZh": "TLFi 记载 signe 的标记义；火可作信号，但 ignite 与 sign 未证明同根。",
    "analysisEn": "TLFi attests signe as a distinctive mark; fire can be a signal but ignite and sign are not established as cognates.",
    "memberLanguages": {
      "sign": "EN",
      "signal": "EN / FR",
      "signe": "FR",
      "signaler": "FR",
      "ignite": "EN",
      "ignition": "EN"
    }
  },
  {
    "id": "v2-maintain",
    "v": 2,
    "k": "maintain",
    "zh": "维持、维护与时间",
    "en": "Maintenance and time",
    "left": [
      "maintain",
      "maintenance",
      "maintenir",
      "maintenant"
    ],
    "right": [
      "维持",
      "维护",
      "现在",
      "持续"
    ],
    "links": [
      {
        "left": "maintain",
        "right": "维持",
        "type": "meaning",
        "note": "通行义项 / Conventional sense",
        "origin": "editor-example"
      },
      {
        "left": "maintenance",
        "right": "维护",
        "type": "meaning",
        "note": "通行义项 / Conventional sense",
        "origin": "editor-example"
      },
      {
        "left": "maintenant",
        "right": "现在",
        "type": "meaning",
        "note": "通行义项 / Conventional sense",
        "origin": "editor-example"
      },
      {
        "left": "maintenant",
        "right": "维护",
        "type": "contrast",
        "note": "时间义不同于维护 / Temporal sense differs",
        "origin": "editor-example"
      }
    ],
    "source": "立方体结构在同一种语言内，maintain维持，maintenance维护，maintenant现在",
    "analysisZh": "TLFi 将 maintenir 溯至用手持握，maintenance 来自 maintenir，maintenant 来自相关拉丁表达并演化为时间义。立方体是作者模型。",
    "analysisEn": "TLFi derives maintenir from holding by hand, maintenance from maintenir, and maintenant from a related Latin expression with later temporal senses. Cube is an author model, not established geometry.",
    "memberLanguages": {
      "maintain": "EN",
      "maintenance": "EN / FR",
      "maintenir": "FR",
      "maintenant": "FR"
    }
  },
  {
    "id": "v2-explicit",
    "v": 2,
    "k": "explicit",
    "zh": "解释词群与 li 字群",
    "en": "Explanation and li character set",
    "left": [
      "explicit",
      "explique",
      "explain",
      "explicite"
    ],
    "right": [
      "理",
      "立",
      "利",
      "力",
      "里",
      "礼",
      "历",
      "粒"
    ],
    "links": [
      {
        "left": "explain",
        "right": "理",
        "type": "meaning",
        "note": "讲明道理的语义联想 / Explaining reasons",
        "origin": "editor-example"
      },
      {
        "left": "explain",
        "right": "粒",
        "type": "contrast",
        "note": "同音字不等于同义 / Homophony is not synonymy",
        "origin": "editor-example"
      }
    ],
    "source": "explicit明确，explique解释，explain；理立得住脚，利力里礼历粒",
    "analysisZh": "区别解释与明确性；li 字集合需要对照。",
    "analysisEn": "Distinguish explanation and explicitness; proposed Chinese li set needs controls.",
    "memberLanguages": {
      "explicit": "EN",
      "explique": "FR",
      "explain": "EN",
      "explicite": "FR"
    }
  },
  {
    "id": "v4-gen",
    "v": 4,
    "k": "gen",
    "zh": "GEN 词群与根、干字群",
    "en": "GEN group and 根/干 characters",
    "left": [
      "gen",
      "generate",
      "gene",
      "general",
      "général",
      "generous",
      "généreux"
    ],
    "right": [
      "根",
      "干",
      "艮",
      "亘",
      "真",
      "珍",
      "振",
      "臻",
      "贞",
      "广",
      "整",
      "正"
    ],
    "links": [
      {
        "left": "generate",
        "right": "根",
        "type": "sound",
        "note": "作者待检音义映射 / Author's candidate sound-meaning association",
        "origin": "editor-example"
      },
      {
        "left": "general",
        "right": "广",
        "type": "meaning",
        "note": "一般性与广泛性概念 / Generality and breadth",
        "origin": "editor-example"
      },
      {
        "left": "generous",
        "right": "根",
        "type": "contrast",
        "note": "慷慨不等于根 / Generosity is not a root",
        "origin": "editor-example"
      }
    ],
    "source": "干gan，gun/gin/gen/generate；根、真；general广/整，意义扩大或转换。",
    "analysisZh": "产生、普遍、慷慨分语义；gan/gun/gin 必须先给义项和反例；根/干是待检映射。",
    "analysisEn": "Separate birth/generation, generality and generosity; gan/gun/gin are comparison candidates requiring explicit senses and counterexamples.",
    "memberLanguages": {
      "gen": "ROOT",
      "generate": "EN",
      "gene": "EN",
      "general": "EN",
      "général": "FR",
      "generous": "EN",
      "généreux": "FR"
    }
  },
  {
    "id": "v4-effect",
    "v": 4,
    "k": "effect",
    "zh": "FACT/FECT 词群与相近音字",
    "en": "FACT/FECT family and sound neighbors",
    "left": [
      "effect",
      "effectif",
      "defect",
      "perfect",
      "fact",
      "fait",
      "faire",
      "act"
    ],
    "right": [
      "翡",
      "菲",
      "发",
      "法",
      "阀",
      "伐",
      "做",
      "事"
    ],
    "links": [
      {
        "left": "faire",
        "right": "做",
        "type": "meaning",
        "note": "通行义项 / Conventional sense",
        "origin": "editor-example"
      },
      {
        "left": "effect",
        "right": "翡",
        "type": "sound",
        "note": "候选音联想 / Candidate sound association",
        "origin": "editor-example"
      },
      {
        "left": "act",
        "right": "翡",
        "type": "contrast",
        "note": "相近形式不足以给出语义 / Form alone does not give meaning",
        "origin": "editor-example"
      }
    ],
    "source": "fait对应fact、act，fect/ fact/fict/act，实际本身即完美；辅音骨架。",
    "analysisZh": "TLFi 可支持 faire 的拉丁 facere 来源；fact/fait 与 effect/perfect/defect 逐词核验；act 另列，不能把相似辅音当作同根。",
    "analysisEn": "TLFi documents French faire from Latin facere. Analyze fact/fait and effect/perfect/defect as proposed family members separately from act; identical consonants do not establish one root.",
    "memberLanguages": {
      "effect": "EN",
      "effectif": "FR",
      "defect": "EN",
      "perfect": "EN",
      "fact": "EN",
      "fait": "FR",
      "faire": "FR",
      "act": "EN"
    }
  },
  {
    "id": "v4-form",
    "v": 4,
    "k": "form",
    "zh": "FORM 词群与性质",
    "en": "FORM group and properties",
    "left": [
      "form",
      "farm",
      "forme",
      "firm",
      "conformer",
      "conforme",
      "confirmer",
      "confirm"
    ],
    "right": [
      "盈",
      "赢",
      "应",
      "硬",
      "鹰",
      "形",
      "固"
    ],
    "links": [
      {
        "left": "form",
        "right": "形",
        "type": "meaning",
        "note": "形状义 / Shape sense",
        "origin": "editor-example"
      },
      {
        "left": "firm",
        "right": "硬",
        "type": "meaning",
        "note": "坚固性质的语义比较 / Firmness comparison",
        "origin": "editor-example"
      },
      {
        "left": "farm",
        "right": "形",
        "type": "contrast",
        "note": "不同词义 / Different sense",
        "origin": "editor-example"
      }
    ],
    "source": "farm/form构词形式，form形式firm硬；confirm确认，conformement符合。",
    "analysisZh": "外形与坚实可认知联想；confirm/conform 区分；farm/form 不能仅凭音形认定同源。",
    "analysisEn": "Shape and firmness can be cognitively associated; distinguish confirm/conform, and do not assert farm/form as one family.",
    "memberLanguages": {
      "form": "EN",
      "farm": "EN",
      "forme": "FR",
      "firm": "EN",
      "conformer": "FR",
      "conforme": "FR",
      "confirmer": "FR",
      "confirm": "EN"
    }
  },
  {
    "id": "v4-media",
    "v": 4,
    "k": "media",
    "zh": "中介与形似反例",
    "en": "Mediation and spelling counterexamples",
    "left": [
      "media",
      "middle",
      "médium",
      "médiatique",
      "mad"
    ],
    "right": [
      "媒",
      "中",
      "狂"
    ],
    "links": [
      {
        "left": "media",
        "right": "媒",
        "type": "meaning",
        "note": "媒介义 / Mediation",
        "origin": "editor-example"
      },
      {
        "left": "middle",
        "right": "中",
        "type": "meaning",
        "note": "中间义 / Middle",
        "origin": "editor-example"
      },
      {
        "left": "mad",
        "right": "媒",
        "type": "contrast",
        "note": "狂与媒介并非同义 / Madness differs from mediation",
        "origin": "editor-example"
      }
    ],
    "source": "media、middle、mad；中间人是媒。",
    "analysisZh": "中介关系是有效认知图式；mad 是不同词义，作为反例。",
    "analysisEn": "Mediation between entities is a valid conceptual schema; mad is a contrasting word, not a demonstrated relative.",
    "memberLanguages": {
      "media": "EN",
      "middle": "EN",
      "médium": "FR",
      "médiatique": "FR",
      "mad": "EN"
    }
  },
  {
    "id": "v4-secteur",
    "v": 4,
    "k": "secteur",
    "zh": "分割、领域与汉字",
    "en": "Partition, domain and characters",
    "left": [
      "secteur",
      "sect",
      "secte",
      "section",
      "segment"
    ],
    "right": [
      "色",
      "塞",
      "瑟",
      "涩",
      "啬",
      "社",
      "舍",
      "些",
      "分"
    ],
    "links": [
      {
        "left": "section",
        "right": "分",
        "type": "meaning",
        "note": "部分/划分 / Part or division",
        "origin": "editor-example"
      },
      {
        "left": "sect",
        "right": "社",
        "type": "meaning",
        "note": "群体语义比较 / Group association",
        "origin": "editor-example"
      },
      {
        "left": "segment",
        "right": "色",
        "type": "contrast",
        "note": "颜色与划分为不同概念 / Color differs from partition",
        "origin": "editor-example"
      }
    ],
    "source": "secteur产业，sect教派，segment部分，社舍色se些xie。",
    "analysisZh": "划分是共享结构操作；群体和颜色义分开。",
    "analysisEn": "Partitioning is a shared structural operation, but social group and color are distinct.",
    "memberLanguages": {
      "secteur": "FR",
      "sect": "EN",
      "secte": "FR",
      "section": "EN / FR",
      "segment": "EN / FR"
    }
  },
  {
    "id": "v4-multiple",
    "v": 4,
    "k": "multiple",
    "zh": "拼写邻近反例",
    "en": "Similar-spelling controls",
    "left": [
      "multiple",
      "tumulte",
      "tumult",
      "lock",
      "clock",
      "cock"
    ],
    "right": [
      "多",
      "骚乱",
      "锁",
      "钟",
      "公鸡"
    ],
    "links": [
      {
        "left": "multiple",
        "right": "多",
        "type": "meaning",
        "note": "通行义项 / Conventional sense",
        "origin": "editor-example"
      },
      {
        "left": "clock",
        "right": "钟",
        "type": "meaning",
        "note": "通行义项 / Conventional sense",
        "origin": "editor-example"
      },
      {
        "left": "cock",
        "right": "锁",
        "type": "contrast",
        "note": "相近拼写而词义不同 / Similar spelling, divergent meaning",
        "origin": "editor-example"
      }
    ],
    "source": "multiple/tumult，类似lock/clock/cock，加辅音。",
    "analysisZh": "加首字母/音节可产生无关词；这组适合作为反例控制。",
    "analysisEn": "Adding a letter or syllable can yield unrelated words; these examples serve as a counterexample control set.",
    "memberLanguages": {
      "multiple": "EN / FR",
      "tumulte": "FR",
      "tumult": "EN",
      "lock": "EN",
      "clock": "EN",
      "cock": "EN"
    }
  }
];
const COINS = [
  {
    "word": "perform",
    "lang": "en",
    "gloss": "表演；执行",
    "glossEn": "perform; carry out",
    "candidate": "好表格",
    "source": "Volume 3 follow-up discussion / 语言书3补充讨论",
    "quote": "perform表演，好表格。",
    "zh": "读音及构词联想；实际用法仍保留表演、执行。",
    "en": "Sound and construction association; ordinary meanings remain separate."
  },
  {
    "word": "perfect",
    "lang": "en",
    "gloss": "完美的；使完善",
    "glossEn": "perfect; make perfect",
    "candidate": "好行为",
    "source": "Volume 3 follow-up discussion / 语言书3补充讨论",
    "quote": "perfect，好行为。",
    "zh": "作者创造性表达；好行为只覆盖部分理想化语境。",
    "en": "A creative expression; good conduct covers only some possible contexts."
  },
  {
    "word": "democrat",
    "lang": "en",
    "gloss": "民主主义者；民主党人（依语境）",
    "glossEn": "democrat; Democrat depending on context",
    "candidate": "半治",
    "source": "Volume 1 / 语言书1",
    "quote": "demcrat，半治",
    "zh": "保留原拼写 demcrat；半治不是正式政治术语或现行译名。",
    "en": "Original spelling demcrat retained; the coinage is not a conventional political term."
  },
  {
    "word": "suggest",
    "lang": "en",
    "gloss": "建议；暗示",
    "glossEn": "suggest; imply",
    "candidate": "下给",
    "source": "Volume 1 / 语言书1",
    "quote": "suggest，下给",
    "zh": "创造性音义重编码；与建议、暗示的语义距离待检。",
    "en": "Creative recoding; the semantic distance from suggestion remains to be assessed."
  },
  {
    "word": "spectaculaire",
    "lang": "fr",
    "gloss": "壮观的；引人注目的",
    "glossEn": "spectacular",
    "candidate": "壮光",
    "source": "Volume 3 / 语言书3",
    "quote": "所以spectaculair可以对应壮光的。",
    "zh": "保留 spectaculair 原形；壮光通过光的意象创作。",
    "en": "Preserve original spelling spectaculair; 壮光 uses imagery of light."
  },
  {
    "word": "sky",
    "lang": "en",
    "gloss": "天空",
    "glossEn": "sky",
    "candidate": "盖",
    "source": "Volume 1 / 语言书1",
    "quote": "sky盖，在太空中飞行看地球，有一个盖子",
    "zh": "以天空为盖的形象联想；不作为同源证据。",
    "en": "Sky-as-cover imagery; not evidence of historical cognacy."
  }
];
const TYPES = {meaning:["Meaning","语义关联"],sound:["Sound hypothesis","语音假说"],shape:["Shape / structure","字形／结构"],creative:["Creative association","创造性联想"],contrast:["Counterexample","反例"]};
const LIMIT=12;
function clean(s){return String(s??"").trim();}
function parseSet(raw) {
  const unique=[...new Set(String(raw??"").split(/[\n,，;；、]+/u).map(s=>s.trim().normalize("NFC")).filter(Boolean))];
  if(unique.length>LIMIT || unique.some(x=>x.length>80)) throw Error("limit");
  return unique;
}
function keepLinks(links,left,right){return links.filter(x=>left.includes(x.left)&&right.includes(x.right));}
function setLink(links,left,right,type,note){
  if(!left||!right||!Object.hasOwn(TYPES,type)||!clean(note)||clean(note).length>500) throw Error("link");
  return [...links.filter(x=>x.left!==left||x.right!==right),{left,right,type,note:clean(note),origin:"reader-draft"}];
}
function makeCoin(values,example){
  const keys=["lang","word","gloss","candidate","sound","meaning","shape","context"];
  const record=Object.fromEntries(keys.map(k=>[k,clean(values[k])]));
  if(!["en","fr","other"].includes(record.lang)||!record.word||!record.gloss||!record.candidate||!/\p{Script=Han}/u.test(record.candidate)) throw Error("required");
  if(!["sound","meaning","shape","context"].some(k=>record[k])) throw Error("reason");
  if(record.word.length>120||record.gloss.length>300||record.candidate.length>80||["sound","meaning","shape","context"].some(k=>record[k].length>500)) throw Error("limit");
  return {...record,status:"creative-draft",evidence:"unverified",origin:"reader-draft",
    reference:example?{source:example.source,word:example.word,candidate:example.candidate,quote:example.quote,
      distinction:"Author example; current draft is not attributed to the author."}:null};
}
function exportRecord(kind,data){return {schema:"unilanguage-research-workbench-v1",kind,publication_status:"unpublished",evidence_status:"unverified",...data};}
if(typeof module!=="undefined"&&module.exports) module.exports={parseSet,keepLinks,setLink,makeCoin,exportRecord,SETS,COINS,TYPES};
if(typeof document==="undefined") return;
const $=id=>document.getElementById(id);
if(!$("set-preset")||!$("coin-form")) return;
const lang=()=>document.documentElement.dataset.readerLanguage||"bilingual";
const tr=(en,zh)=>lang()==="zh-Hans"||lang()==="zh-Hant"?zh:lang()==="bilingual"?en+" · "+zh:en;
const el=(tag,text,attrs={})=>{const node=document.createElement(tag);if(text!==undefined)node.textContent=text;for(const[k,v]of Object.entries(attrs))node.setAttribute(k,v);return node;};
function options(node,items,preferred=node.value){node.replaceChildren(...items.map(([value,label])=>el("option",label,{value})));if(items.some(([v])=>v===preferred))node.value=preferred;}
let setSource=null,left=[],right=[],links=[],coinSource=null,cards=[],setMessage=null,coinMessage=null;
function message(kind,en,zh){const value=[en,zh];if(kind==="set")setMessage=value;else coinMessage=value;$(kind+"-status").textContent=tr(...value);}
function addLine(parent,label,value){const p=el("p");p.append(el("strong",label+"："),document.createTextNode(value));parent.append(p);}
function sourceBlock(){
 const box=$("set-source");box.replaceChildren();
 if(!setSource){box.append(el("p",tr("Blank reader-created set. No author provenance claimed.","读者自建集合，不归属于作者。")));return;}
 const p=el("p");p.append(el("a",tr("Language Book "+setSource.v,"语言书"+setSource.v),{href:"legacy-language-book-"+setSource.v+".html"}),document.createTextNode(" · "+setSource.k+" · "+tr("Existing editorial note — not verbatim","已有编辑摘要，非逐字原文")));box.append(p);
 box.append(el("blockquote",setSource.source,{"data-reader-original-copy":"","lang":"zh-Hans"}));
 addLine(box,tr("Prior editorial analysis","既有编辑分析"),tr(setSource.analysisEn,setSource.analysisZh));
 box.append(el("p",tr("Preset members and links are editor-curated candidates, including additional controls or glosses; not an assertion that the author proposed every pair.","预设成员与关系为编辑演示候选，含补充释义或反例；不代表作者提出了每个对应。")));
}
function coinBlock(){
 const box=$("coin-source");box.replaceChildren();
 if(!coinSource){box.append(el("p",tr("Independent reader draft. No author example attached.","独立读者草案，无作者案例来源。")));return;}
 addLine(box,tr("Author reference","作者参考"),coinSource.source);
 box.append(el("blockquote",coinSource.quote,{"data-reader-original-copy":"","lang":"zh-Hans"}));
 addLine(box,tr("Editorial note","编辑说明"),tr(coinSource.en,coinSource.zh));
 box.append(el("p",tr("Any card saved from this form is your working draft; the original author example is separately attributed.","此表单保存的卡片属于读者草案；作者原例另列来源。")));
}
function displayLeft(l){const label=setSource?.memberLanguages?.[l];return label?l+" ["+label+"]":l+" ["+tr("unassigned","待标")+"]";}
function lookup(l,r){return links.find(x=>x.left===l&&x.right===r);}
function linkInputs(preferredText){
 const l=$("link-left"),r=$("link-right");options(l,left.map(x=>[x,displayLeft(x)]));options(r,right.map(x=>[x,x]));
 options($("link-type"),Object.entries(TYPES).map(([v,t])=>[v,tr(...t)]));
 $("save-link").disabled=!left.length||!right.length;$("delete-link").disabled=$("save-link").disabled;
 if(!preferredText)showSelected();
}
function showSelected(){
 const l=$("link-left").value,r=$("link-right").value,found=lookup(l,r);
 $("link-type").value=found?.type||"meaning";$("link-note").value=found?.note||"";
 updateSelection();
}
function updateSelection(){
 for(const button of $("matrix").querySelectorAll("button[data-left]")){
   button.setAttribute("aria-pressed",String(button.dataset.left===$("link-left").value&&button.dataset.right===$("link-right").value));
 }
}
function renderMatrix(){
 const box=$("matrix");box.replaceChildren();
 if(!left.length||!right.length){box.append(el("p",tr("Enter both sets to build a matrix.","输入左右两个集合以生成矩阵。")));return;}
 const table=el("table"),caption=el("caption",tr("Candidate links · — = not assessed","候选关系矩阵 · — 表示未评价"));table.append(caption);
 const h=el("thead"),hr=el("tr");hr.append(el("th",tr("Word / character","词／字"),{scope:"col"}));right.forEach(r=>hr.append(el("th",r,{scope:"col"})));h.append(hr);table.append(h);
 const body=el("tbody");
 for(const l of left){const row=el("tr");row.append(el("th",displayLeft(l),{scope:"row"}));for(const r of right){
 const entry=lookup(l,r),type=entry?.type||"",label=entry?tr(...TYPES[type]):"—";
 const btn=el("button",label,{type:"button",class:"workbench-cell","data-left":l,"data-right":r,"data-type":type,"aria-label":l+" ↔ "+r+" — "+(entry?label:tr("Unassessed","未评价")),"aria-pressed":"false"});
 btn.addEventListener("click",()=>{$("link-left").value=l;$("link-right").value=r;showSelected();$("link-type").focus();});
 const td=el("td");td.append(btn);row.append(td);}body.append(row);}table.append(body);box.append(table);updateSelection();
}
function renderLinks(){
 const box=$("links-list");box.replaceChildren();
 if(!links.length){box.append(el("p",tr("No recorded links yet.","尚无已记录关系。")));return;}
 const table=el("table"),head=el("thead"),row=el("tr");
 for(const t of [["Pair","对应"],["Type","类型"],["Reason / counterexample","理由／反例"],["Attribution / status","出处／状态"]])row.append(el("th",tr(...t),{scope:"col"}));head.append(row);table.append(head);
 const body=el("tbody");for(const link of links){const r=el("tr");for(const v of [link.left+" ↔ "+link.right,tr(...TYPES[link.type]),link.note,(link.origin==="editor-example"?tr("Editorial example","编辑演示"):tr("Reader draft","读者草案"))+" · "+tr("Unverified","待核")])r.append(el("td",v));body.append(r);}table.append(body);box.append(table);
}
function applyGroups(){
 try {const l=parseSet($("left-set").value),r=parseSet($("right-set").value);
 if(!l.length||!r.length){message("set","Both sets must contain at least one entry.","两侧集合至少各有一个成员。");return;}
 const old=links.length;left=l;right=r;links=keepLinks(links,left,right);
 $("left-set").value=left.join("\n");$("right-set").value=right.join("\n");linkInputs();renderMatrix();renderLinks();message("set",`Matrix: ${left.length} × ${right.length}; ${old-links.length} removed links.`,`矩阵：${left.length} × ${right.length}；移除 ${old-links.length} 条失效关系。`);
 }catch{message("set","Limit: 12 entries per set; each entry at most 80 characters.","每侧最多12项，每项最多80字符。");}
}
function isApplied(){try{return JSON.stringify(parseSet($("left-set").value))===JSON.stringify(left)&&JSON.stringify(parseSet($("right-set").value))===JSON.stringify(right);}catch{return false;}}
function requireApplied(){if(!isApplied()){message("set","Apply the edited sets first.","请先更新编辑后的集合。");return false;}return true;}
function loadSet(example){
 setSource=example||null;left=example?[...example.left]:[];right=example?[...example.right]:[];links=example?example.links.map(x=>({...x})):[];
 $("left-set").value=left.join("\n");$("right-set").value=right.join("\n");sourceBlock();linkInputs();renderMatrix();renderLinks();message("set",example?"Example loaded. You may edit it.":"Blank sets ready.",example?"已载入案例，可继续编辑。":"已新建空白集合。");
}
function download(name,payload){const blob=new Blob([JSON.stringify(payload,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const link=el("a",undefined,{href:url,download:name});document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);}
function resetCoin(example){
 coinSource=example||null;$("coin-form").reset();$("coin-lang").value=example?.lang||"en";$("coin-word").value=example?.word||"";$("coin-gloss").value=example?tr(example.glossEn,example.gloss):"";$("coin-candidate").value=example?.candidate||"";$("coin-meaning").value=example?tr(example.en,example.zh):"";
 coinBlock();message("coin",example?"Author example loaded for exploration.":"Blank draft ready.",example?"已载入作者案例供研究。":"已新建空白草案。");
}
function renderCoins(){
 const box=$("coins-list");box.replaceChildren();
 if(!cards.length){box.append(el("p",tr("No drafts saved in this session.","本次会话尚未保存草案。")));return;}
 cards.forEach((c,index)=>{const a=el("article");a.append(el("h4",c.word+" → "+c.candidate));
 for(const [key,en,zh] of [["lang","Language","语种"],["gloss","Conventional meaning","通行词义"],["sound","Sound","音"],["meaning","Meaning","义"],["shape","Form","形"],["context","Context / limits","用／限制"]])if(c[key])addLine(a,tr(en,zh),c[key]);
 addLine(a,tr("Status","状态"),tr("Creative draft · unverified · reader-created","创造性草案 · 待核 · 读者创作"));
 if(c.reference){addLine(a,tr("Separate author reference","独立作者参考"),c.reference.source+" · "+c.reference.word+" → "+c.reference.candidate);a.append(el("blockquote",c.reference.quote,{"data-reader-original-copy":"","lang":"zh-Hans"}));}
 const remove=el("button",tr("Remove draft","移除草案"),{type:"button"});remove.addEventListener("click",()=>{cards.splice(index,1);renderCoins();message("coin","Draft removed.","已移除草案。");});a.append(remove);box.append(a);});
}
function refreshLanguage(){
 options($("set-preset"),SETS.map(s=>[s.id,tr("Book "+s.v+" · "+s.en,"语言书"+s.v+" · "+s.zh)]));
 options($("coin-preset"),COINS.map((c,i)=>[String(i),c.word+" → "+c.candidate+" ("+c.lang.toUpperCase()+")"]));
 options($("coin-lang"),[["en",tr("English","英语")],["fr",tr("French","法语")],["other",tr("Other","其他")]]);
 sourceBlock();coinBlock();linkInputs(true);renderMatrix();renderLinks();renderCoins();
 if(setMessage)$("set-status").textContent=tr(...setMessage);if(coinMessage)$("coin-status").textContent=tr(...coinMessage);
}
$("load-set").addEventListener("click",()=>loadSet(SETS.find(x=>x.id===$("set-preset").value)));
$("new-set").addEventListener("click",()=>loadSet(null));
$("apply-set").addEventListener("click",applyGroups);
for(const id of ["link-left","link-right"])$(id).addEventListener("change",showSelected);
$("save-link").addEventListener("click",()=>{if(!requireApplied())return;try{links=setLink(links,$("link-left").value,$("link-right").value,$("link-type").value,$("link-note").value);renderMatrix();renderLinks();message("set","Candidate link saved, not verified.","候选关系已保存，仍待核。");}catch{message("set","Choose both members and enter a reason or counterexample.","请选中两侧成员并填写依据或反例。");}});
$("delete-link").addEventListener("click",()=>{if(!requireApplied())return;links=links.filter(x=>x.left!==$("link-left").value||x.right!==$("link-right").value);showSelected();renderMatrix();renderLinks();message("set","Link removed.","已移除关系。");});
$("export-set").addEventListener("click",()=>{if(!requireApplied())return;if(!left.length||!right.length){message("set","Build a matrix before export.","请先建立集合矩阵。");return;}download("unilanguage-set-mapping.json",exportRecord("set-mapping",{left,right,links,source_member_languages:Object.fromEntries(left.filter(w=>setSource?.memberLanguages?.[w]).map(w=>[w,setSource.memberLanguages[w]])),reference:setSource?{volume:setSource.v,headword:setSource.k,editorial_summary:setSource.source,source_kind:"editorial-condensation-not-verbatim"}:null}));message("set","Mapping export prepared.","已生成映射导出文件。");});
$("load-coin").addEventListener("click",()=>resetCoin(COINS[Number($("coin-preset").value)]));
$("new-coin").addEventListener("click",()=>resetCoin(null));
$("coin-form").addEventListener("submit",ev=>{ev.preventDefault();try{const values=Object.fromEntries(["lang","word","gloss","candidate","sound","meaning","shape","context"].map(k=>[k,$("coin-"+k).value]));const c=makeCoin(values,coinSource);if(cards.some(x=>x.lang===c.lang&&x.word===c.word&&x.candidate===c.candidate)){message("coin","This word and candidate already exist. Remove the old draft before replacing it.","该原词与候选词已存在；如需替换，请先移除旧草案。");return;}cards.push(c);renderCoins();message("coin","Candidate card created. It remains an unpublished draft.","候选卡片已生成，仍为未发表草案。");}catch(err){message("coin",err.message==="reason"?"Add at least one reasoning or context field.":"Check required fields, Han characters and length limits.",err.message==="reason"?"请至少填写一项音、义、形或用的思路。":"请核对必填项、汉字及长度限制。");}});
$("export-coins").addEventListener("click",()=>{if(!cards.length){message("coin","Create at least one card first.","请先生成至少一张卡片。");return;}download("unilanguage-coinage-drafts.json",exportRecord("coinage",{cards}));message("coin","Candidate export prepared.","已生成候选草案导出文件。");});
document.addEventListener("reader-language-change",refreshLanguage);
refreshLanguage();loadSet(SETS[0]);resetCoin(COINS[0]);
})();