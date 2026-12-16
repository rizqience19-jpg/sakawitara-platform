// node animasi/gym/sampul-hook.js <html abs> <out png> <t>  — bingkai 1080 lebar dengan judul hook & tokoh terungkap
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();await p.goto('file://'+process.argv[2]);
const d=await p.evaluate(([t])=>{window.REVEAL=true;return window.SAKA.frame(t,1080)},[Number(process.argv[4]||3)]);require('fs').writeFileSync(process.argv[3],Buffer.from(d.split(',')[1],'base64'));await b.close()})();
