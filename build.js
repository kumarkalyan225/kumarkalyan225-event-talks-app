const fs = require('fs');

const template = fs.readFileSync('template.html', 'utf8');
const styles = fs.readFileSync('style.css', 'utf8');
const script = fs.readFileSync('script.js', 'utf8');
const talks = fs.readFileSync('talks.json', 'utf8');

let finalHtml = template.replace('{{styles}}', styles);
finalHtml = finalHtml.replace('{{script}}', script);
finalHtml = finalHtml.replace('{{talks}}', talks);

fs.writeFileSync('index.html', finalHtml);

console.log('index.html generated successfully!');
