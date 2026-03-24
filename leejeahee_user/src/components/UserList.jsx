import { useEffect, useState } from "react";

const UserList=({onDelete})=>{
    let[users, setUsers]=useState([]);
    useEffect(()=>{
        fetch("https://jsonplaceholder.typicode.com/users") //함수 호출
        .then((re)=>re.json())
        .then((data)=>{
            setUsers(data);
        })
        .catch((err)=>console.error("데이터 로드 실패! :", err));
    },[]); //마운트
    
    const onClickDeleteButton=({onDelete, id})=>{
        onDelete(id);
    }
 
    return(
        <>
        <h2>사용자 목록</h2>
        <input placeholder="검색어를 입력하세요"/>
            {users.map((item) => (
            <li key={item.id}>
                {item.name} ({item.email})
                <button>수정</button>
                <button onClick={()=>onClickDeleteButton(id)}>삭제</button>
            </li>
            
            ))}
        </>
    );
}
export default UserList;
