
let userName = "John"
let userBrand  = "Dell"

function UserDetails(){
    let userId = "1021"
    let passKey ="976542"

    return(
        <>
        <h1>Your UserID : {userId}</h1>
        <h1>Your PassKey : {passKey}</h1>
        
        </>
    )
}


function UserProfile (){
    return (
        <>
        <h1>Hi ,{userName}</h1>
        <h1>Welcome to our {userBrand} shop </h1>
        </>
    )
}

export {UserDetails};
export default UserProfile;