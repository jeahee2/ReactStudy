import { useState, useRef } from "react";

function Editor({ onCreate }) {
  const [content, setContent] = useState("");
  const inputRef = useRef();

  const onChangeContent = (e) => {
    setContent(e.target.value);
  };

  const onSubmit = () => {
    if (content === "") {
      inputRef.current.focus();
      return;
    }
    onCreate(content);
    setContent("");
  };
  const onKeydown = (e) => {
    if (e.keyCode === 13) {
      onSubmit();
    }
  };
  return (
    <div className="Editor">
      <h2>사용자 추가</h2>
      <input
        ref={inputRef}
        onChange={onChangeContent}
        onKeyDown={onKeydown}
        type="text"
        placeholder="User Name"
      />
      <input
        ref={inputRef}
        onChange={onChangeContent}
        onKeyDown={onKeydown}
        type="text"
        placeholder="User Email"
      />
      <button onClick={onSubmit}>추가</button>
    </div>
  );
}
export default Editor;
