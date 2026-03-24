var var2=1; 
const VAR3=1; //상수

var var2=4;
function test(){
    console.log("선언적 함수")
}
test(); //선언 함수 호출

let var1=function(){
    console.log("익명 함수");
};
var1(); //익명함수 호출

let var4=()=>{
    console.log("화살표 함수");
}

let var5=()=>{
    console.log("콜백 함수")    
    }

var4(10);
console.log(var1);

let isEmoty = false
let result1= true||false

let truthyVar = "hi";
if(truthyVar){
    console.log("true 취급")
}else {
    console.log("false 취급")
}

function printName(person){
    if(person.name===undefined || person.name!==null){
        console.log(person.name);
    }
}

let per= { 
    name:"김미림",
};

printName(per);

//<변수 선언시 주의할 점>
//$,_ 제외한 기호 사용 금지
//숫자로 시작 금지
//키워드 금지

//단락평가 활용 사레(1)
function functA(){
    console.log("false return");
    return false;
}
function functB(){
    console.log("true return");
    return true;
}
console.log(functA()&&functB());