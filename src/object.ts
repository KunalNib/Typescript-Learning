const chai={
    name:"Masala Chai",
    price:20,
    isHot:true
}

// {
//     name:string,
//     price:number,
//     isHot:true,
// }

let tea:{
    name:string | number,
    price:number,
    isHot:true
}
tea={
    name:"Ginger Tea",
    price:25,
    isHot:true
}

type Tea ={
    name:string,
    price:number,
    ingredients:string[]
}
let MasalaChai: Tea ={
    name:"MASALA CHAI",
    price:20,
    ingredients:["adrak","elayachi"]
}


type Cup={
    size:string,
}
let SmallCup:Cup={
    size:"100ml"
}
let BigCup={
    size:"300ml",
    typeofChai:"MASALA"
}
SmallCup=BigCup;//we can save more args in schema if we fulfill the required args but can't save any less
console.log(SmallCup);

type Item={name:string,price:number}
type Address={city:string,state:string}

type Order={
    id:string,
    items:Item[],
    address:Address
}


type Chai={
    name:string,
    price:number,
    isHot:boolean,
}

const updateChai=(updates:Partial<Chai>)=>{
    console.log(updates);
}

updateChai({});
updateChai({price:100});
updateChai({price:100,isHot:true});

type ChaiOrder={
    name?:string,
    quantity?:string,
}

const getChaiOrder=(order:Required<ChaiOrder>)=>{//Required makes everything required
    console.log(order);
}

// getChaiOrder({})//can;t do as everything is required

getChaiOrder({name:"MASALA CHAI",quantity:"200mml"});//everything needs to be passed as per schema


type BasicChaiInfo=Pick<Chai,"name"|"price">;//name and price must be present in the object

let someChai:BasicChaiInfo={
    name:'Masala',
    price:20
}

type PublicData=Omit<Chai,"isHot">;//we don't need to give isHot arg


