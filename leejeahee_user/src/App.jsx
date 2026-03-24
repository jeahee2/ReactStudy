import { useState } from 'react'
import Header from './components/Header'
import Editor from './components/Editor'
import List from './components/List'
import { useRef } from 'react'

function App() {
  const [user, setUser] = useState([])
  const idRef=useRef(11);

  const onDelete=(targetId)=>{
    setUser(user.filter((item)=>item.id!==targetId));
  };

  const onUpdate=(targetId)=>{
    setUser(
      todo.map((item)=>{
        return item.id===targetId?{...item, isDone:!item.isDone}:item;
      })
    );

  };

  return (
    <>
    
      <div>
        <Header/>
        <Editor/>
        <List user={user} onDelete={onDelete} onUpdate={onUpdate}/>
      </div>
      
    </>
  )
}

export default App
