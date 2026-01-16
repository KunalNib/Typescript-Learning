type UserData={
    name:string
    age:number
}

class User implements UserData{
    name="kunal";
    age=10;
}

interface Above20{
    above:'true' |'false';
}

class AgeGroup implements Above20 {
    above:'true'|"false"="true";
}

interface Response {
    ok:true|false
}


class MyRes implements Response{
    ok:boolean=true;
}

type Config={
    readonly appName:string,
    version:number,
}

const cfg:Config={
    appName:"KunAPP",
    version:1
}

//can't do this now
// cfg.appName="just"

