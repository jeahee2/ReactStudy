import {Routes,Route, Link, useNavigate} from "react-router-dom"
import Userlist from "./components/Userlist"
import Timer from "./components/Timer"
import Home from "./components/Home"
import Navi from "./components/common/Navi"
import SimpleCounterPage from "./pages/SimpleCounterPage"
import TodoApp from "./pages/TodoApp"
import ReducerExam from "./components/todoCopmpmponents/ReducerExam"
import ShowItem from "./components/ShowItem"

function App() {

  return(
    <>
    <Navi/>
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/usermenu" element={<Userlist/>}/>
      <Route path="/timermenu" element={<Timer/>}/>
      <Route path="/simplecountermenu" element={<SimpleCounterPage/>}/>
      <Route path="/todomenu" element={<TodoApp/>}/>
      <Route path="/reducermenu" element={<ReducerExam/>}/>
      <Route path="/showItem/:id" element={<ShowItem/>}/>

    </Routes>


    </>
  )
}

export default App
