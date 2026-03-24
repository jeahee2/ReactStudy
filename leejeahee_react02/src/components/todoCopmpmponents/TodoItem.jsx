import "./TodoItem.css"

function TodoItem({id, isDone, content, date, onDelete, onUpdate}) {
  const onClickDeleteButton=()=>{
    onDelete(id);
  };
  const onChangeCheckbox=()=>{
    onUpdate(id);
  };
  
  return (
    <div className="TodoItem">
      <input type="checkbox" onChange={onChangeCheckbox} checked={isDone}/>
      <div className="contetn">{content}</div>
      <div className="date">{date}</div>
      <button onClick={onClickDeleteButton}>삭제</button>
      
    </div>
  );
}
export default TodoItem;
