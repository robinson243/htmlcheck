const { test } = require("node:test");
const assert = require("node:assert");
const fs = require("node:fs");
const path = require("node:path");
const { analyser } = require("../htmlcheck.js");

const lire = (nom) => fs.readFileSync(path.join(__dirname, nom), "utf8");

const erreursDe = (fichier, regle) =>
  analyser(lire(fichier)).filter((e) => e.regle === regle);

test("img-alt : images sans alt", () => {
  const erreurs = erreursDe("images.html", "img-alt");
  assert.strictEqual(erreurs.length, 2);
  assert.deepStrictEqual(erreurs.map((e) => e.ligne), [4, 7]);
});

test("link-href : liens sans href valide", () => {
  const erreurs = erreursDe("liens.html", "link-href");
  assert.strictEqual(erreurs.length, 4);
  assert.deepStrictEqual(erreurs.map((e) => e.ligne), [4, 5, 6, 9]);
});

test("id-unique : id en double", () => {
  const erreurs = erreursDe("ids.html", "id-unique");
  assert.strictEqual(erreurs.length, 3);
  assert.deepStrictEqual(erreurs.map((e) => e.ligne), [5, 6, 8]);
});