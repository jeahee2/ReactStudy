import TodoItem from "./TodoItem";
import { useState } from "react";
import { TodoStateContext } from "../../pages/TodoApp2";

export default function List({todo, onDelete, onUpdate}){
    const [search, setSearch]=useState("");
    const onChangeSearch = (e)=>{
        setSearch(e.target.value);
    };

    const getFilteredDate = ()=>{
        if(search===""){
            return todo;
        }
        return todo.filter(
            (item)=>item.content.toLowerCase().includes(search.toLowerCase())
        );
    }


    return(
        <div className="List">
            <h4>Todo List🌱</h4>
            <input onChange={onChangeSearch} value={search} placeholder="검색어를 입력하세요" />

        {todo.map((item)=>{
            return (<TodoItem  key={item.id}{...item} onDelete={onDelete} onUpdate={onUpdate}
            />
          );
        })}

        </div>
    );
}
