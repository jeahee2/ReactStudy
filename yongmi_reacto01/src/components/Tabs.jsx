import { useState } from "react";

const Tabs = ()=>{
    const [activeTab, setActiveTab] = useState("home");

    return(
    <div style={{backgroundColor : "yellow"}}>
        <button onClick={()=>setActiveTab("home")}>home</button>
        <button onClick={()=>setActiveTab("about")}>about</button>
        {activeTab==="home"&&<p>Welcome Home!</p>}
        {activeTab==="about"&&<p>about Us!</p>}
    </div>
    );
};

export default Tabs