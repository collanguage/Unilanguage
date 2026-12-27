import { readFileSync } from "node:fs";
const yunnanReferences = JSON.parse(readFileSync(new URL("../data/reader-script-locales.json", import.meta.url), "utf8")).locales["yi-yunnan"].referenceRecords ?? [];

export const yunnanYiTitle = ["Standardized Yunnan Yi", "云南规范彝文", "Écriture yi normalisée du Yunnan"];

const sources = [
  ["Yunnan Standardized Yi–Chinese Dictionary (2014; bibliographic record)", "《云南规范彝文彝汉词典》（2014年版，书目）", "Dictionnaire yi normalisé du Yunnan–chinois (2014 ; notice)", "https://ci.nii.ac.jp/ncid/BB24758959"],
  ["Unicode proposal L2/22-183, Table 1, Yunnan D0 source", "Unicode 提案 L2/22-183，表1，云南 D0 字典来源", "Proposition Unicode L2/22-183, tableau 1, source D0 du Yunnan", "https://www.unicode.org/L2/L2022/22183-yi-preliminary.pdf#page=4"],
  ["Uni-Yi community resources (not the provincial standard)", "零彝社区资源（不等同云南省规范）", "Ressources communautaires Uni-Yi (distinctes de la norme provinciale)", "https://www.uniyi.org/en"],
  ["Yunnan standardized Yi font and input method (official notice)", "云南规范彝文字库及型码输入法（官方公告）", "Police et méthode de saisie du yi normalisé du Yunnan (annonce officielle)", "https://mzzj.yn.gov.cn/html/2023/weishudongtai_0110/46340.html"],
  ["Yunnan Ethnic and Religious Affairs Commission · 2024 publication notice", "云南省民族宗教委 · 2024 年编译出版公告", "Commission des affaires ethniques et religieuses du Yunnan · annonce de 2024", "https://mzzj.yn.gov.cn/html/2024/weishudongtai_0119/52328.html"],
  ["2024 notice reproduced by Yizuren (credited to the provincial ethnic languages office)", "彝族人网转载公告（署名云南省民语委办公室）", "Annonce de 2024 reproduite par Yizuren (attribuée au bureau provincial des langues ethniques)", "https://www.yizuren.com/book/sxdt/46353.html"],
  ["Yi Studies Network · account of the standardization work (supplementary)", "彝学研究网 · 云南规范彝文工作历程（补充资料）", "Réseau d’études yi · historique de la normalisation (complément)", "https://www.yixueyanjiu.com/newsview.jsp?class=8&amp;id=32485"],
  ["Xidian University journal · font and character-set encoding (2011)", "西安电子科技大学《电子科技》· 字库设计及字符集编码（2011）", "Revue de l’université de Xidian · police et codage du jeu de caractères (2011)", "https://journal.xidian.edu.cn/dzkj/CN/abstract/abstract8895.shtml"],
  ["Unicode 17.0 §18.7 · Yi", "Unicode 17.0 第 18.7 节 · 彝文", "Unicode 17.0 §18.7 · yi", "https://www.unicode.org/versions/Unicode17.0.0/core-spec/chapter-18/"],
  ["Unicode 18.0 beta status", "Unicode 18.0 测试版状态", "État de la version bêta d’Unicode 18.0", "https://www.unicode.org/versions/Unicode18.0.0/"],
];

const sections = [
  ["yunnan-yi-history", ["The Yunnan scheme", "云南方案与试行", "Le projet du Yunnan"],
    ["The Yunnan provincial government approved a trial of standardized Yunnan Yi in 1987. Its main area of use is in Yi communities in Yunnan. The scheme combines meaning-based and sound-based signs, with meaning-based signs predominating in the reported repertoire. A supplementary account of the standardization work identifies a cross-dialect writing reference as a design goal. Pronunciation and use still need to be documented for each variety.",
      "1987 年，云南省政府批准试行云南规范彝文，主要通行区域为云南省彝族地区。方案以表意为主，兼用表音字。据《云南规范彝文工作历程》，为不同方言的读写提供共同参考是规范化的目标，具体读音和用法仍需按地区查证。",
      "Le gouvernement provincial du Yunnan a approuvé un essai en 1987, principalement dans les régions yi du Yunnan. Le système associe des signes à valeur sémantique, majoritaires, et des signes phonétiques. Selon l’historique des travaux, il vise un repère écrit commun à plusieurs variétés, dont les usages et les prononciations doivent être documentés séparément."]],
  ["yunnan-yi-repertoire", ["The 2024 repertoire", "2024 年出版的字符集", "Le répertoire publié en 2024"],
    ["The 2024 publication notice reports 2,536 characters after editorial consolidation: 2,188 meaning-based and 348 phonetic. The book covers writing rules, strokes, radicals, the character set and common vocabulary. These counts describe the repertoire reported for that edition.",
      "2024 年出版公告介绍，整理后的《云南规范彝文字符集及常用词汇》收录 2536 个单字，其中表意单字 2188 个、表音字 348 个。该书涵盖书写规则、笔画、部首、字符集及常用词汇。这是该版整理后的字符集统计。",
      "L’annonce de 2024 indique 2 536 caractères après révision, dont 2 188 à valeur sémantique et 348 phonétiques. Le livre couvre les règles d’écriture, les traits, les radicaux, le jeu de caractères et le vocabulaire courant. Ces chiffres concernent cette édition."]],
  ["yunnan-yi-encoding", ["Comparison with Liangshan Yi", "与规范凉山彝文的对照", "Comparaison avec le yi du Liangshan"],
    ["Standardized Liangshan Yi in Sichuan is a syllabary for Liangshan Nuosu. Unicode 17.0 documents that syllabary and its radicals. Unicode 18.0 is a beta draft as checked for this page. The Yunnan repertoire has no verified Unicode mapping in the sources used here. Local character-set codes, input codes and font positions require separate interpretation.",
      "四川规范凉山彝文以音节字书写凉山诺苏语。Unicode 17.0 说明其音节文字和部首。核查时 Unicode 18.0 仍为测试版。本站所核资料尚不能为云南方案字符集建立可核实的 Unicode 对照表。地方字符集编码、输入法编码和字库位置须分别解读。",
      "Le yi normalisé du Liangshan, au Sichuan, est un syllabaire de la variété nuosu du Liangshan. Unicode 17.0 documente ce syllabaire et ses radicaux. Unicode 18.0 était en bêta lors de la vérification. Les sources consultées n’établissent pas de correspondance Unicode vérifiable pour le répertoire du Yunnan. Les codes de saisie et les positions dans une police demandent une interprétation distincte."]],
  ["yunnan-yi-design", ["Glyphs and design references", "字形与艺术设计参考", "Glyphes et références pour la création"],
    ["The 2011 study describes character formation through changes such as shifting components or adding strokes. Designers can study these features in context and cite the edition and page. Mark original artwork as a design and seek regional review before assigning a reading or meaning. This page links to sources for glyph study while redistribution rights for fonts and tables remain unverified.",
      "2011 年论文摘要介绍了部件易位、增添笔画等构字现象。艺术设计可参考这些结构特点，引用时记录版本和页码。原创设计应标明其创作身份；拟配读音或释义时，应请熟悉相关地区用法的人核对。本站提供查阅来源，字库和字表的再分发许可仍待核实。",
      "L’étude de 2011 décrit notamment le déplacement de composants et l’ajout de traits. Les créateurs peuvent étudier ces structures en indiquant l’édition et la page. Une création doit être identifiée comme telle, et sa lecture ou son sens soumis à une personne connaissant l’usage régional. Les droits de redistribution des polices et tableaux restent à vérifier."]],
];

export function renderYunnanYi(copy) {
  return `<article class="section yi-preparation" aria-labelledby="yunnan-yi-title">
    <h1 id="yunnan-yi-title">${copy(...yunnanYiTitle)}</h1>
    <p>${copy("A reader’s guide to the Yunnan regional standard, its published repertoire and use as a design reference. English and French are summaries of the Chinese guide. The linked sources retain their original languages.",
      "云南地方规范的阅读资料，涵盖方案、出版字符集和设计参考。英文与法文为中文资料的摘要，所链接的原始资料保留原文。本栏目尚无云南规范彝文译文。",
      "Guide du standard régional du Yunnan, de son répertoire publié et de son intérêt pour la création. L’anglais et le français résument le guide chinois. Les sources restent dans leur langue d’origine.")}</p>
    ${sections.map(([id,heading,body]) => `<section aria-labelledby="${id}"><h2 id="${id}">${copy(...heading)}</h2><p>${copy(...body)}</p></section>`).join("")}
    <section aria-labelledby="yunnan-yi-dictionary-references">
      <h2 id="yunnan-yi-dictionary-references">${copy("Yunnan dictionary reference register","云南彝汉词典字形对照索引","Registre de références du dictionnaire yi–chinois du Yunnan")}</h2>
      <p>${copy("The 2014 Yunnan dictionary is used as a separate reference. Unicode proposal L2/22-183 identifies two entries by their D0 source identifiers and gives their Shiping Nisu readings. The source table shows the glyphs; the identifiers below are not encoded characters or translations of the website.","以2014年《云南规范彝文彝汉词典》作为独立参考。Unicode 提案 L2/22-183 的表1列出两项云南 D0 来源及石屏尼苏语读音。字形见原表；下列编号并非 Unicode 字符，也不是网站译文。","Le dictionnaire de 2014 sert de référence distincte. Le tableau 1 de la proposition Unicode L2/22-183 identifie deux entrées D0 et leurs lectures nisu de Shiping. Les glyphes figurent dans la source ; les identifiants ne sont ni des caractères encodés ni des traductions du site.")}</p>
      <ul>${yunnanReferences.map(record => `<li><a href="${record.source}" data-reader-original-copy><code>${record.id}</code></a> · <span data-reader-original-copy>${record.reading}</span> · ${copy(record.meaningEn,record.meaningZh,record.meaningFr)} · ${copy("Digital glyph pending","数字字形待补","Glyphe numérique en attente")}</li>`).join("")}</ul>
      <p>${copy("The provincial font and input method are documented, but no authorized downloadable font and compatible character map have been verified here. The distinct Yunnan reading mode retains source text until those resources are available. The Sani scan font and general Yi community resources are not substitutes for the Yunnan provincial standard.","官方资料已说明省规范字库与输入法，本项目尚未取得可合法再分发的字库和匹配字表。云南阅读模式在资源具备前保留原文；撒尼扫描字库与通用彝文社区资料均不能直接代替云南省规范。","La police et la saisie provinciales sont documentées, mais aucune police redistribuable et table compatible n'a été vérifiée ici. Le mode du Yunnan conserve le texte source en attendant ces ressources ; les polices sani et les ressources communautaires ne remplacent pas la norme provinciale.")}</p>
    </section>
    <section aria-labelledby="yunnan-font-preflight">
      <h2 id="yunnan-font-preflight">${copy("Digital font candidates and encoding validation","候选字库与编码验证","Polices candidates et validation du codage")}</h2>
      <p>${copy("The provincial office reports version 1.1 of its standardized Yi font and shape-based input software, with Song and Hei typefaces. Uni-Yi offers two downloadable common-script fonts and dialect dictionaries. Their availability does not establish redistribution rights, nor does a cross-dialect font establish Yunnan provincial character equivalence.","省民语委办公室公告介绍了云南规范彝文字库及型码输入法 1.1 版（宋体、黑体）。零彝提供两套通用彝文字库及分方言在线词典，但可下载不代表可再分发，通用字库也不等于云南省规范字表。","Le bureau provincial indique la version 1.1 de sa police normalisée (Song et Hei) et de sa méthode de saisie. Uni-Yi propose deux polices communes et des dictionnaires dialectaux. Le téléchargement ne prouve ni le droit de redistribution ni l’équivalence avec le standard provincial.")}</p>
      <ul><li><a href="https://mz.yn.gov.cn/html/2023/weishudongtai_0110/46340.html">${copy("Provincial font notice","省规范字库公告","Annonce provinciale")}</a></li><li><a href="https://www.uniyi.org/en#download/panel">${copy("Uni-Yi font download information (community standard)","零彝字库下载说明（社区方案）","Informations sur les polices Uni-Yi (standard communautaire)")}</a></li></ul>
      <p>${copy("An independently inspected font file in the public yidir repository (LSTY-Yi-Simple.ttf, internal family LSTY-Yi-Black v1.90) has 4,416 mapped codepoints, of which 4,226 are private-use. Its embedded license notice requires the original author’s permission, despite the repository-level MIT label. Neither the permission nor correspondence with the provincial character set is established. This font is not served by this site.","已检查公开 yidir 仓库的 LSTY-Yi-Simple.ttf 文件（内部字体名 LSTY-Yi-Black，1.90 版）：字库映射共 4416 个码位，其中 4226 个为专用区码位。仓库虽标注 MIT 许可，但字库内部声明需原作者许可才可使用；目前未取得该许可，也未验证与省规范字表的对应。本网站不提供该字库。","Le fichier LSTY-Yi-Simple.ttf du dépôt public yidir (nom interne LSTY-Yi-Black v1.90) contient 4 416 points de code mappés, dont 4 226 privés. Sa notice intégrée exige l’autorisation de l’auteur malgré la licence MIT du dépôt. Les droits et la correspondance provinciale restent non établis. Ce site ne distribue pas cette police.")} <a href="https://github.com/isljsy/yidir">${copy("Source repository","来源仓库","Dépôt source")}</a></p>
      <p>${copy("Before integration: obtain permission for web embedding and redistribution, match the 2024 repertoire of 2,536 entries to the exact font version, validate character identifiers, private-use mappings and glyph coverage, and check actual rendering. Technical validation does not establish correct meaning or legal permission. No font has been integrated yet.","接入前需取得网页嵌入及再分发许可，将 2024 年的 2536 字与具体字库版本逐字对应，并检查字表编号、专用区编码、字形覆盖及实际显示。技术验证不能证明字义或使用授权正确。当前尚未接入字库。","Avant intégration : obtenir le droit d’intégration web et de redistribution, relier les 2 536 entrées de 2024 à la version exacte de la police, vérifier les identifiants, les codes privés, la couverture et le rendu. La validation technique ne prouve ni le sens ni les droits. Aucune police n’est encore intégrée.")}</p>
    </section>
    <section aria-labelledby="yunnan-yi-sources">
      <h2 id="yunnan-yi-sources">${copy("Sources and further reading","来源与阅读入口","Sources et lectures")}</h2>
      <p>${copy("The official notice returned HTTP 403 in this environment. The credited reproduction supplied the verified figures. The circulated scheme PDF returned HTTP 503. Its provenance and reuse terms remain unverified.",
        "本次云端访问官方公告返回 403，统计数字以署名转载正文核对。流传的方案 PDF 返回 503，发布机构与重用条件暂未核实。",
        "L’annonce officielle a renvoyé une erreur HTTP 403 dans cet environnement. La reproduction attribuée a permis de vérifier les chiffres. Le PDF diffusé a renvoyé une erreur 503, et son origine et ses droits restent à vérifier.")}</p>
      <ul>${sources.map(([en,zh,fr,url]) => `<li><a href="${url}">${copy(en,zh,fr)}</a></li>`).join("")}</ul>
      <p><a href="space-language.html#heritage-yi-yunnan">${copy("Yunnan sources in the Heritage Registry","符号遗产登记库的云南资料","Sources du Yunnan dans le registre patrimonial")}</a></p>
      <p><a href="yi-preparation.html">${copy("Liangshan Nuosu reader preparation","规范凉山诺苏彝文准备页","Préparation de la lecture en nuosu du Liangshan")}</a></p>
    </section>
  </article>`;
}

