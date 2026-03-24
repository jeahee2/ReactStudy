import { useState } from "react";
import { useRef } from "react";

function Register(){
    const inputRef=useRef();

    const [input, setInput] =useState({
        name:"",
        birth:"",
        country:"",
        bio:""

    });

    const onChange=(e)=>{
        setInput({
            ...input,
            [e.target.name]:e.target.value
        })
    }
    
    const onsubmit=()=>{
        if(input.name===""){
            inputRef.current.focus();
        }
    };

    return(
        <>
            <h1>회원 가입</h1>
            <div>
                이름 : <input ref={inputRef} name="name" value={input.name} onChange={onChange}/>{input.name}
            </div>
            <div>
                생일 : <input type="date" name="birth" value={input.birth} onChange={onChange}/>{input.birth}
            </div>
            <div>
                국적 : 
                <select name="country" value={input.country} onChange={onChange}>
                    <option value="kr">한국</option>
                    <option value="us">미국</option>
                    <option value="uk">영국</option>
                </select>
                {input.country}
            </div>
            <div>
                자기소개 : <textarea name="bio" onChange={onChange}>{input.bio}</textarea>{input.bio}
            </div>
            <button onClick={onsubmit}>제출</button>
        </>
    );
};


export default Register;