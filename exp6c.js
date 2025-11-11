import React, {useState} from "react";

function App(){
	
	const [count, setCount] = useState(0);
	const [name, setName] = useState("");
	const [keyPressed, setKeyPressed] = useState(); 

	const handleClick = () => {
		setCount(count+1);
	};

	const handleRightClick = (e) =>{
		e.preventDefault();
		setCount(count-1);
	};

	const handleKeyPress = (e) =>{
		setKeyPressed(e.key);
	};

	const handleMouseEnter = ()=>{
		setKeyPressed("Mouse Entered the button");
	};

	const handleMouseLeft = ()=>{
		setKeyPressed("Mouse Left the button ");
	}

	const handleSubmit = (e)=>{
		e.preventDefault();
		alert(`Hi, ${name || "user"} your name is enrolled`);
		setName("");
	};
	
	return(
		<div style = {{textAlign : "center"}}>
			<h1> React JS Event Handling </h1>
			<p> {count} </p>


			<button
				onClick = {handleClick}
				onContextMenu = {handleRightClick}
				onMouseEnter = {handleMouseEnter}
				onMouseLeave = {handleMouseLeft} 
			>
				Click/Right Click Me
			</button>
			<br/><br/>

			<b> {keyPressed} </b>

			<form onSubmit = {handleSubmit}> 
				<input 
					type = "text"
					name = "name"
					value = {name}
					onChange = {(e) => setName(e.target.value)}
					onKeyPress = {handleKeyPress} 
				/>
				<button type="submit"> Submit </button>			
			</form>
		</div>
	);
}

export default App;
