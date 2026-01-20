function logUserData(name:string ,age:number):void{//void Data type
    console.log(`${name} is ${age}yrs old`);
}

type User={
    name:string,
    age:number
}
function getUser():User{
    return{
        name:"kunal",
        age:20
    }
}


function CreateUser(UserData:{name:string,age:number,gender:'Male'|'Female'}):number{
    return UserData.age;
}

