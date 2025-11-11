import React,{useState} from "react";

function Child({user,onMessageSend}){
	return(
		<div style = {styles.childBox}>
			<h3> Child Component </h3>
			<p> Recevied User : <b>{user.name}</b>({user.email}) </p>

			<button onClick = {()=>onMessageSend("Hi, This msg is from child Component")}>
				Send msg to parent
			</button>
		</div>
	);
}

function App(){
	const [user] = useState({name:"Adi",email:"adi@gmail.com"});
	const [messageFromChild,setMessageFromChild] = useState("");

	const handleMessageFromChild = (msg) =>{
		setMessageFromChild(msg);
	};
	
	return(
		<div style = {styles.parentBox}>
			<h3> Parent Component </h3>
			<p> user info shared with child component below </p>

			<Child user={user} onMessageSend={handleMessageFromChild}/>
		
			{messageFromChild && (<p> Message From Child : {messageFromChild} </p>)}
		</div>
	);
}

const styles = {
	parentBox:{
		margin: "20px auto",
		padding : "20px",
		border: "2px solid blue",
		width : "400px"
	},
	childBox:{
		margin: "20px auto",
		padding : "20px",
		border: "2px solid green",
		width : "300px"
	}
}

export default App;