import { useState } from "react"
import Counter from "./components/Counter";
import LikeButton from "./components/LikeButton";
import Tabs from "./components/Tabs";
import SearchFrom from "./components/SearchFrom";

//컴포넌트


function App() {
  
  return (
    <>
    <h1>useState() hook함수 예제(1)</h1>
    <Counter/>
    <hr/>
    <LikeButton/>
    <hr/>
    <Tabs/>
    <hr/>
    <SearchFrom/>
    </>
  );
};

export default App
