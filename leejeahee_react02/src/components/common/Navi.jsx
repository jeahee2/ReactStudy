import{Link, useNavigate} from "react-router-dom"

export default function Navi(){
    const nav =useNavigate();
    const onClickButton=()=>{
      nav("/usermenu")
    };
    return(
        <>
        <div>
            <Link to={"/"}>[Home]</Link>
            <Link to={"/usermenu"}>[사용자목록]</Link>
            <Link to={"/timermenu"}>[타이머]</Link>
            <button onClick={onClickButton}>사용자목록 버튼</button>
            <Link to={"/simplecountermenu"}>[간단한 카운터]</Link>
            <Link to={"/todomenu"}>[Todo List 앱]</Link>
            <Link to={"/reducermenu"}>[useReducer 연습]</Link>
            <Link to={"/showItem/3"}>[useParams연습]</Link>
      </div>


        </>
    );
}