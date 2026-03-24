function Button({color="blue", text, children}){
    //console.log(props);
    const btnClick=(e)=>{
        console.log(e);
        console.log("X값:", e.clientX);
        alert("클릭!")
    };
    return(
        <>
            <button style={{color:color}} onClick={btnClick}>{text}
            {children}
            </button>
        </>
    );
}

export default Button;