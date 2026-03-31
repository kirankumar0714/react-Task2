import React from "react"
import "./elementCreation.css"


function BehindScene() {
    const items = ["React Learning", "Understanding React Elements"];
    const element = React.createElement(
        "h2",
        null,
        items.map((item) =>
            React.createElement('p', { className: "elementValue" }, item)
        )
    );
    return (
            <div className="elementValue">
                {/* {element} */}
            <h2>React Learning</h2>
            <h2>Understanding React Elements</h2>
            </div>
            // React.createElement is the function that runs behind the scenes of JSX changes jsx into react elements 
    )
}
export default BehindScene