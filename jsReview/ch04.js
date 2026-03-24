//1. 객체생성
new Object();
obj1.name ="장용미"

let obj2={name:"장용미"}
obj2.name="아이브"
obj2.age=17;
delete obj2.age;
let keyValue = "name"
obj2[keyValue]="홍길동";

let obj3=new Date();

if(obj==obj2){
    console.log("같은 오브젝트");
}else{
    console.log("다른 오브젝트");
}