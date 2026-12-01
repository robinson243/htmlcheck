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
      //   for (let i = 0; i < imgList.length; i++) {
      //     const element = imgList[i];
      //     const positions = dom.nodeLocation(element).startLine;
      //     console.log(
      //       `image ligne ${positions} : ${element.getAttribute("src")}`,
      //     );
      //   }

      console.log(verifyImages(imgList, dom));
    });
  } catch (err) {
    console.error(`erreur : impossible de lire ${argv[2]}`);
  }
}
