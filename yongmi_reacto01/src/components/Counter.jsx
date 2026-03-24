import { useState } from "react";

const Counter = () => {
    let [countNum, setCountNum]=useState(0);
    const btnClick1 = ()=>{
        setCountNum(countNum+1);
    };
    
    const btnClick2 = ()=>{
        setCountNum(countNum-1);
    };
    
    return(
    <>
    <h1>{countNum}</h1>
    <button onClick={btnClick1}>증감</button>
    <button onClick={btnClick2}>감소</button>
    </>
    );
  };

  export default Counter
  