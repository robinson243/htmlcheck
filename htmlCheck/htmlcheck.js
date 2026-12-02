argv = process.argv;
argvLength = argv.length;

const fs = require("node:fs");

const verifyImages = (imgList, doc) => {
  const error = [];
  for (let i = 0; i < imgList.length; i++) {
    const errLine = {
      ligne: "",
      regle: "",
      message: "",
    };
    const element = imgList[i];
    if (!element.hasAttribute("alt")) {
      errLine.ligne = doc.nodeLocation(element).startLine;
      errLine.regle = "img-alt";
      errLine.message = `image sans attribut alt (${element.getAttribute("src")})`;
      error.push(errLine);
    }
  }
  return error;
};

const verifyLink = (linkList, doc) => {
  const error = [];
  for (let i = 0; i < linkList.length; i++) {
    const errLine = {
      ligne: "",
      regle: "",
      message: "",
    };
    const element = linkList[i];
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

const verifyIds = (Ids, doc) => {
  const tab = [];
  const error = [];
  for (let i = 0; i < Ids.length; i++) {
    const errLine = {
      ligne: "",
      regle: "",
      message: "",
    };
    const el = Ids[i].id;
    if (tab.indexOf(el) === -1) tab.push(el);
    else {
      errLine.ligne = doc.nodeLocation(Ids[i]).startLine;
      errLine.regle = "id-unique";
      errLine.message = `id "${el}" déjà utilisé`;
      error.push(errLine);
    }
  }
  return error;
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
      console.log(`${argv[2]} : ${data.length} caracteres`);
      const { JSDOM } = require("jsdom");
      const dom = new JSDOM(data, { includeNodeLocations: true });
      const document = dom.window.document;
      const imgList = document.querySelectorAll("img");
      const linkList = document.querySelectorAll("a");
      const Ids = document.querySelectorAll("[id]");
      //   console.log(Ids[0].id);

      //   console.log(verifyImages(imgList, dom));
      //   console.log(verifyLink(linkList, dom));
      console.log(verifyIds(Ids, dom));
    });
  } catch (err) {
    console.error(`erreur : impossible de lire ${argv[2]}`);
  }
}
