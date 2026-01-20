const userTypes:string[]=["normal","admin"];
const arr:number[]=[1,2,3,4,5,6,7];

// arr.push("num");//can't do as it's a numbers
arr.push(8);
arr.shift();
arr.pop();

const arr2d:number[][]=[[1,2,4],[1,2,3]];
console.log(arr);

console.log("arr2d :",arr2d);


const rating:Array<number>=[2,3,4]
console.log(rating);

type User={
    name:string,
    age:number,
    gender:'Male'|'Female'
}

const UserArr:User[]=[{name:'kunal',age:19,gender:"Male"}];
console.log(UserArr);

const cities:readonly string[]=["Nagpur","Yavtmal","Mumbai"];
console.log(cities);


//Tuples only things defined here can we entered in the userInfo and readonly if optional if we doesn't want to change something
let ChaiTuple:readonly[string,number];

ChaiTuple=["Masala",20];


const ChaiItems:[name:string,price:number]=["Masala",20];

enum Serve{
    LARGE,
    MEDIUM,
    SMALL
}

const size=Serve.LARGE
console.log(size);

enum Status{
    PENDING=100,
    SERVED,//101
    CANCELLED,//102
}

enum ChaiType{
    MASALA="masala",
    GINGER='ginger',
}

function MakeChai(type:ChaiType){
    console.log(type);
}
MakeChai(ChaiType.MASALA);

console.log(Status);