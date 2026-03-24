import { useState } from "react"
//컴포넌트
const Light = ({isOn}) => {
  return(
    <>
    {isOn=== "ON"?(
      <h1 style={{background:"orange"}}>ON</h1>
    ):(
      <h1 style={{background:"gray"}}>OFF</h1>
    )}
    </>
  );
};


function App() {
  let [state, setState]=useState(0);
  const [bulb, setBulb]=useState("OFF");

  const btnClick = ()=>{
    setState(state+1);
  };
  const btubClick=()=>{
    setBulb(bulb==="OFF"?"ON":"OFF");
  };

  return (
    <>
    <div>
      <h1>{state}</h1>
      <button  onClick={btnClick}>+버튼</button>
    </div>

    <div>
      <Light isOn={bulb}/>
      <button onClick={btubClick}>끄기/켜기</button>
    </div>
    </>
  )
}

export default App
