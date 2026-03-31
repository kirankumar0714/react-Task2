
function Fragment(){
    let title = "Learning Fragment";
    let description ="Fragment is used instead of Div";
    const alerting = ()=>{
        alert("Welcome Buddy !")
    }
    return(
        <>
        <div>
        Title : {title}
        </div>
        <div>
        Description : {description}
        </div>
        <div>
        <button onClick={alerting}>Click</button>
        </div>
        </>
    )
}
export default Fragment