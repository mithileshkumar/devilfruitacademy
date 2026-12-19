import { readFileSync, writeFileSync } from "node:fs";
const order = JSON.parse(readFileSync("content/order.json"));
const ids = new Set(),
  imports = [];
const rows = order.map((group) => {
  if (!group.length) throw Error("A level cannot be empty");
  return (
    "[" +
    group
      .map((slug) => {
        const file = "./content/" + slug + ".json";
        const lesson = JSON.parse(readFileSync(file));
        if (
          !lesson.id ||
          ids.has(lesson.id) ||
          !lesson.answers.includes(lesson.right)
        )
          throw Error("Check " + slug);
        ids.add(lesson.id);
        const name = "lesson" + ids.size;
        imports.push("import " + name + ' from "' + file + '"');
        return name;
      })
      .join(",") +
    "]"
  );
});
writeFileSync(
  "data.ts",
  "// Generated from content/order.json by catalog.mjs\n" +
    imports.join("\n") +
    "\nexport const courses=[" +
    rows.join(",\n") +
    "]\n",
);
