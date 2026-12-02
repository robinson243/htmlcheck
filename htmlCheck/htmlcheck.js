argv = process.argv;
argvLength = argv.length;

const fs = require("node:fs");

const verifierImages = (document, doc) => {
  const error = [];
  for (let i = 0; i < document.length; i++) {
    const errLine = {
      ligne: "",
      regle: "",
      message: "",
    };
    const element = document[i];
    if (!element.hasAttribute("alt")) {
      errLine.ligne = doc.nodeLocation(element).startLine;
      errLine.regle = "img-alt";
      errLine.message = `image sans attribut alt (${element.getAttribute("src")})`;
      error.push(errLine);
    }
  }
  return error;
};

const verifierLiens = (document, doc) => {
  const error = [];
  for (let i = 0; i < document.length; i++) {
    const errLine = {
      ligne: "",
      regle: "",
      message: "",
    };
    const element = document[i];
    if (
      !element.hasAttribute("href") ||
      element.getAttribute("href").trim().length === 0
    ) {
      errLine.ligne = doc.nodeLocation(element).startLine;
      errLine.regle = "link-href";
      errLine.message = `lien sans href ("${element.text}")`;
      error.push(errLine);
    }
  }

  return error;
};

const verifierIds = (document, doc) => {
  const tab = [];
  const error = [];
  for (let i = 0; i < document.length; i++) {
    const errLine = {
      ligne: "",
      regle: "",
      message: "",
    };
    const el = document[i].id;
    if (tab.indexOf(el) === -1) tab.push(el);
    else {
      errLine.ligne = doc.nodeLocation(document[i]).startLine;
      errLine.regle = "id-unique";
      errLine.message = `id "${el}" déjà utilisé`;
      error.push(errLine);
    }
  }
  return error;
};

const analyser = (html) => {
  const resp = [];
  const { JSDOM } = require("jsdom");
  const dom = new JSDOM(html, { includeNodeLocations: true });
  const document = dom.window.document;

  const imgList = document.querySelectorAll("img");
  const linkList = document.querySelectorAll("a");
  const idsList = document.querySelectorAll("[id]");

  const resImg = verifierImages(imgList, dom);
  const resLink = verifierLiens(linkList, dom);
  const resIds = verifierIds(idsList, dom);

  for (let i = 0; i < resImg.length; i++) resp.push(resImg[i]);
  for (let i = 0; i < resLink.length; i++) resp.push(resLink[i]);
  for (let i = 0; i < resIds.length; i++) resp.push(resIds[i]);
  resp.sort((a, b) => a.ligne - b.ligne);
  return resp;
};

const showResult = (res) => {
  let count = res.length;

  if (count === 0) console.log("Aucune erreur");
  else {
    for (let i = 0; i < count; i++) {
      const el = res[i];
      console.log(`ligne ${el.ligne} : [${el.regle}] ${el.message}`);
    }
    console.log(`${count} erreur(s) trouvée(s)`);
  }
};

if (argvLength == 2) {
  console.log("usage : node htmlcheck.js <fichier.html>");
}
if (argvLength == 3) {
  try {
    fs.readFile(argv[2], "utf8", (err, data) => {
      if (err) {
        console.error(`erreur : impossible de lire ${argv[2]}`);
        return;
      }
      // console.log(`${argv[2]} : ${data.length} caracteres`);
      const res = analyser(data);
      showResult(res);
    });
  } catch (err) {
    console.error(`erreur : impossible de lire ${argv[2]}`);
  }
}
