import { useState } from "react";

const SearchFrom = ()=>{
    let [searchKeyword, setSearchkeyword]=useState("");
    const serachOnChane=(e)=>{
        setSearchkeyword(e.target.value);
    };
    return(
        <>
        검색어 : <input onChange={serachOnChane}/> {searchKeyword}
        </>
    );
}
export default SearchFrom