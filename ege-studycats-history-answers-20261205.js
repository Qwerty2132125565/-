(() => {
  "use strict";
  // Give each confirmed spelling its own entry; leave answer displays and maps intact.
  const variants = new Map(Object.entries({
  "sc-a8fe16a3-abfd-4793-adcc-da5cb026374d": [
    "ВОЛГА",
    "ВОЛГИ",
    "ВОЛГУ"
  ],
  "sc-91f8f216-0358-4f52-baa6-d85db635d049": [
    "ЕКАТЕРИНАВТОРАЯ",
    "ЕКАТЕРИНАВЕЛИКАЯ",
    "ЕКАТЕРИНААЛЕКСЕЕВНА"
  ],
  "sc-91852bf5-b7bb-4315-a073-ebb93443c41d": [
    "НАПОЛЕОНБОНАПАРТ",
    "НАПОЛЕОН",
    "НАПОЛЕОНПЕРВЫЙ"
  ],
  "sc-aaa8ff96-4d27-40df-942a-caeda5bb9407": [
    "СЕНАТСКАЯ",
    "СЕНАТСКАЯПЛОЩАДЬ"
  ],
  "sc-829cae9e-d0c4-4cba-886a-477184c58af8": [
    "НИКОЛАЙПЕРВЫЙ",
    "НИКОЛАЙПАВЛОВИЧ"
  ],
  "sc-27b35d80-31ab-4764-80e6-4167ed2ba2f9": [
    "ИСААКИЕВСКОГО",
    "ИСААКИЕВСКИЙ"
  ],
  "sc-573b6206-f763-4d14-9615-736336b49a15": [
    "НИКОЛАЙПЕРВЫЙ",
    "НИКОЛАЙПАВЛОВИЧ"
  ],
  "sc-d7562f5a-b271-4588-88d2-ee55a418100b": [
    "ИРАН",
    "ПЕРСИЯ"
  ]
}));
  const roman = new Map([
    ["sc-91f8f216-0358-4f52-baa6-d85db635d049", "Екатерина II"],
    ["sc-91852bf5-b7bb-4315-a073-ebb93443c41d", "Наполеон I"],
    ["sc-829cae9e-d0c4-4cba-886a-477184c58af8", "Николай I"],
    ["sc-573b6206-f763-4d14-9615-736336b49a15", "Николай I"]
  ]);
  for (const test of window.EGE_TESTS || []) {
    if (test.subject !== "history") continue;
    for (const q of test.questions || []) {
      const expected = variants.get(q.id);
      if (q.type !== "short" || !expected || q.aliases?.length !== 1) continue;
      const previous = q.aliases[0].split(",").map(value => value.trim());
      if (previous.length === expected.length && previous.every((value,i) => value === expected[i])) {
        const alternative = roman.get(q.id);
        q.aliases = alternative ? [...expected, alternative] : expected;
      }
    }
  }
})();
