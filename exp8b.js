import React, {useState} from "react";

function App(){
	const [count,setCount] = useState(0);

	const handleClick = ()=>{ setCount(count+1)};
	return(
		<div style = {{textAlign : "center"}}>
			<h2>React Updating Screen(Counter Example)</h2>
			<h3> Counter : {count} </h3>
			<button onClick = {handleClick}>
				Click Me
			</button>
		</div>
	);
}

export default App;