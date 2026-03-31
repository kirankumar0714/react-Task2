import React from "react";

let userName = "John";
let userRole = "React Developer";
// class Components
class UserClass extends React.Component {
    render() {
        return (
            <>
                <div>
                    Name : {`${userName}`}
                </div>
                <div>
                    Role : {`${userRole}`}
                </div>
            </>
        )
    }
}

// Functional Components
const UserFunctional = () => {
    return (
        <>
            <div>
                Name : {`${userName}`}
            </div>
            <div>
                Role : {`${userRole}`}
            </div>
        </>
    )
}

export { UserClass ,UserFunctional}