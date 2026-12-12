import { indexThedocument } from "./app.js";
const filepath='./cg-internal-docs.pdf'
await indexThedocument(filepath);
console.log("success")