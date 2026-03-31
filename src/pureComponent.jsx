import { memo, PureComponent } from "react";

let userName = "Kiran Kumar";
let userAge = 21;

// using pure component(class)
class Detail extends PureComponent{
    render(){
       return(
    <>
     <h2>Name:{userName}</h2>
     <h2>Age:{userAge}</h2>
     </>      
    ) 
    }
}


// using React.memo

function PureComponents(){
    return(
        <>
        <h2>Name:{userName}</h2>
        <h2>Age:{userAge}</h2>
        </>
    )

}

const Memoized = memo(PureComponents)



export {Detail ,Memoized}