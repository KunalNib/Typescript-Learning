function getChai(kind:string |number){
    if(typeof(kind)==='string'){
        return `Making ${kind} chai`;
    }
    return `Chai order: ${kind}`;
}

function servechai(msg?:string){
    if(msg){
        return `serving ${msg}`;
    }
    return `serving default masala chai`;
}

type BookObj={
    type:"object",
    name:"string"
}
type Book={
    type:string,
}
let bookstring=`{"name":"The One who still loves you"}` as string;
let bookObj=JSON.parse(bookstring) as BookObj;

console.log(bookObj.name);


const inputEle=document.getElementById("username") as HTMLInputElement;

console.log(inputEle.value);