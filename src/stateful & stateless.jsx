
import { useState } from "react";

// Stateless Component 

function Stateless(props) {
    return (
        <>
        <h1>Name: {props.name}</h1>;
        <h1>Price: {props.price}</h1>;
        <h1>Brand: {props.brand}</h1>;
        </>

    )
}
function Product() {
    return(
        <Stateless
        name={"Laptop"} price={50000} brand={"Dell"}
        />
    )
}


// stateful

function StateFul(){
    const [count,setCount]=useState(0)
    
    const incrementCount =()=>{
        setCount(count+1);
    }

    return(
        <>
        <h2>Count:{count}</h2>
        <button onClick={incrementCount}>Click</button>
        </>
    )
}
export {Product,StateFul};