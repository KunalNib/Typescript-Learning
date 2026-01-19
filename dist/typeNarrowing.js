"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
function getChai(kind) {
    if (typeof (kind) === 'string') {
        return `Making ${kind} chai`;
    }
    return `Chai order: ${kind}`;
}
function servechai(msg) {
    if (msg) {
        return `serving ${msg}`;
    }
    return `serving default masala chai`;
}
let bookstring = `{"name":"The One who still loves you"}`;
let bookObj = JSON.parse(bookstring);
console.log(bookObj.name);
const inputEle = document.getElementById("username");
console.log(inputEle.value);
//# sourceMappingURL=typeNarrowing.js.map