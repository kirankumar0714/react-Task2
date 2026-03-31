import "./composition.css"

const Card = (props) => {
    return (
        <div className="cardData">
           <div style={{...props.style}}>
            <p> {props.name}</p>
            <p>{props.role}</p>
            <p>{props.company}</p>
           </div>
        </div>
    )
}

function UserData() {
    return (
        < >
            <Card 
                name={"John"}
                role={"React Developer"}
                company={"Google"}
                style = {{backgroundColor:"blue" ,margin:10 , padding:20 , color:"azure" ,borderRadius:20}}
            />
            <Card
                name={"Sara"}
                role={"UI Developer"}
                company={"Amazon"}
                style = {{backgroundColor:"blue" ,margin:10 , padding:20 , color:"azure" ,borderRadius:20}}
            />
            <Card
                name={"Alex"}
                role={"Front Developer"}
                company={"Netflix"}
                style = {{backgroundColor:"blue" ,margin:10 , padding:20 , color:"azure" ,borderRadius:20}}
            />
        </>
    )
}

export default UserData
