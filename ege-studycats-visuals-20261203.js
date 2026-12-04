(() => {
  "use strict";
  // Transcribed graphs follow the shifts checked against the source keys.
  // Map equivalents were checked against the question wording, labels and keys.
  const assets = {
    "sc-tarutino": "ege-map-tarutino.webp", // NeoFamily public task 19551
    "sc-pugachev": "ege-map-pugachev.webp", // Public exam task 26048, 2020
    "sc-acquisitions": "ege-map-eighteenth-century.webp", // co8a history20200914proba1otvet, p. 5
    "sc-turkmenchay": "ege-map-turkmenchay.webp", // ppt-online 1046169, slide 59
    "sc-catherine-war": "ege-map-catherine-war-20261204.svg", // Independent schematic; markers fit source tasks 25–28.
    "sc-savings": "ege-chart-savings.webp", // Repet public FIPI task 74830
    "sc-market-supply": "ege-market-supply-shift.svg",
    "sc-market-demand": "ege-market-demand-shift.svg"
  };
  const maps = window.EGE_IMAGES;
  if (!maps) return;
  for (const [key, file] of Object.entries(assets)) maps[key] = "./images/" + file;

  // Match by test identity and original source number, not display order.
  const tests = {
    "f586b291-ef1b-482d-ac1f-ed8ab39128e1": {
      23: "", 24: "", 25: "", 26: "", 27: "sc-tarutino", 28: "sc-tarutino",
      29: "sc-tarutino", 30: "sc-tarutino"
    },
    "4486fb65-c7e7-4fcf-a493-9a5a2936620e": {
      23: "sc-turkmenchay", 24: "sc-turkmenchay", 25: "sc-turkmenchay",
      26: "sc-turkmenchay", 27: "", 28: "", 29: "", 30: ""
    },
    "14a9c015-53fd-438b-bd01-8fbb8297c672": {12: "", 13: "", 14: "", 15: ""},
    "1bdff8ac-c0d1-492a-93eb-b1d7a4fb5f79": {
      21: "sc-pugachev", 22: "sc-pugachev", 23: "sc-pugachev", 24: "sc-pugachev",
      25: "sc-catherine-war", 26: "sc-catherine-war", 27: "sc-catherine-war",
      28: "sc-catherine-war", 29: "sc-acquisitions", 30: "sc-acquisitions"
    },
    "4bbd5e72-a2de-4ab8-a9d2-bd2bd39d419c": {2: "sc-market-supply", 3: "sc-market-demand"},
    "f3a804a2-caf4-49bd-970c-91e3110ea820": {5: "sc-savings"}
  };

  for (const test of window.EGE_TESTS || []) {
    if (!test.id.startsWith("sc-archive-")) continue;
    const entries = tests[test.id.slice("sc-archive-".length)];
    if (!entries) continue;
    for (const question of test.questions) {
      const match = /^StudyCats · задание (\d+)$/.exec(question.sourceLabel || "");
      if (!match || !Object.hasOwn(entries, match[1]) || question.image) continue;
      const image = entries[match[1]];
      if (image) {
        question.image = image;
        if (image === "sc-catherine-war" && (match[1] === "25" || match[1] === "27")) {
          // StudyCats included multiple accepted answers in one comma-separated field.
          question.aliases = [...new Set(question.aliases.flatMap(value => value.split(",").map(s => s.trim()).filter(Boolean)))];
          if (match[1] === "25") question.aliases.push("Екатерина II", "Екатерина 2", "Екатерина");
        }
        if (image === "sc-savings") {
          question.bodyHtml = question.bodyHtml.replace("<p>(диаграмма — см. в тесте на платформе)</p>", "");
        }
      } else {
        const link = /^https:\/\/studycats\.ru\/lk\/homeworks\/by-course\/[0-9a-f-]{36}\/test\/[0-9a-f-]{36}$/.test(question.sourceUrl)
          ? ' <a href="' + question.sourceUrl + '" target="_blank" rel="noopener noreferrer">Открыть исходный тест ↗</a>'
          : "";
        question.bodyHtml = '<p class="note"><strong>Карта пока не восстановлена.</strong> Для этого задания нужна оригинальная схема.' + link + "</p>" + question.bodyHtml;
      }
    }
  }
})();
