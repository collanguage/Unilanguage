import { yiAttestedName } from "./reader-yi-preparation.mjs";

export const yiHubTitle = ["Yi writing resources", "彝文资料", "Ressources sur l’écriture yi"];
export const yiHubLink = ["Yi", "彝文", "Yi"];

export function renderYiHub(copy, escapeHtml) {
  return `<section class="section yi-preparation" aria-labelledby="yi-hub-title">
    <h1 id="yi-hub-title">${copy(...yiHubTitle)}</h1>
    <p>${copy(
      "Choose a regional standard to read about its writing system, sources and translation status. Site-wide Yi reading is still in preparation.",
      "选择地区规范，查看各自的文字体系、来源和翻译进度。整站彝文阅读仍在准备中。",
      "Choisissez une norme régionale pour découvrir son écriture, ses sources et l’état des traductions. La lecture du site en yi reste en préparation."
    )}</p>
    <div class="yi-hub-cards">
      <article class="panel yi-hub-card">
        <h2><a href="yunnan-yi.html">${copy("Yunnan Yi","云南彝文","Yi du Yunnan")}</a></h2>
        <p>${copy(
          "Standardized Yunnan Yi uses primarily meaning-based signs and also uses phonetic signs. The guide covers the trial scheme, published character repertoire and design references.",
          "云南规范彝文以表意为主，兼用表音字。资料页介绍试行方案、出版字符集和字形设计参考。",
          "Le yi normalisé du Yunnan emploie surtout des signes à valeur sémantique, ainsi que des signes phonétiques. Le guide présente le projet, le répertoire publié et des références pour la création."
        )}</p>
        <p>${copy("Chinese guide with English and French summaries. A Yunnan Yi translation is pending.",
          "提供中文资料及英文、法文摘要，云南彝文译文待核对。",
          "Guide chinois avec des résumés en anglais et en français. La traduction en yi du Yunnan est en attente.")}</p>
      </article>
      <article class="panel yi-hub-card">
        <h2><a href="yi-preparation.html">${copy("Sichuan Yi","四川彝文","Yi du Sichuan")}</a></h2>
        <p class="yi-reader-name" lang="ii">${escapeHtml(yiAttestedName.text)}</p>
        <p>${copy(
          "Standardized Liangshan Yi uses syllabic signs to write Liangshan Nuosu. The page includes the attested name, Unicode samples and a translation register.",
          "四川规范凉山彝文使用音节字书写凉山诺苏语。准备页收录有出处的名称、Unicode 字形示例和待译清单。",
          "Le yi normalisé du Liangshan utilise des signes syllabiques pour écrire le nuosu du Liangshan. La page présente le nom attesté, des exemples Unicode et le registre de traduction."
        )}</p>
        <p>${copy("Nuosu text and vocabulary forms are awaiting review.",
          "诺苏彝文正文和词形仍待核对。",
          "Les textes et les formes lexicales en nuosu restent à vérifier.")}</p>
      </article>
    </div>
  </section>`;
}
