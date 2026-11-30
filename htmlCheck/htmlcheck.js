argv = process.argv
argvLength = argv.length

const fs = require('node:fs');

if (argvLength == 2) {
    console.log("usage : node htmlcheck.js <fichier.html>")
}
if (argvLength == 3) {
    try {
        fs.readFile(argv[2], 'utf8', (err, data) => {
            if (err) {
                console.error(`erreur : impossible de lire ${argv[2]}`);
                return;
            }
            console.log(`${argv[2]} : ${data.length} caracteres`);
        });
    } catch (err) {
        console.error(`erreur : impossible de lire ${argv[2]}`);
    }
}