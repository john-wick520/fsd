import React, {useState, useEffect} from "react";

function CounterWithHooks(){
	const[count, setCount] = useState(0);
	
	useEffect(()=>{
		document.title = `You clicked ${count} times`;
	},[count]);

	return(
		<div style = {styles.container}>
			<h2> Counter Using Hooks </h2>
			<p> Count : {count} </p>
			<button onClick = {()=>setCount(count+1)}>
				Increment
			</button>
			<button onClick = {()=>setCount(count-1)}>
				Decrement
			</button>
		</div>
	);
}

class CounterWithoutHooks extends React.Component
{
	constructor()
	{
		super();
		this.state = {count:0}
	}

	componentDidUpdate()
	{
		document.title = `You clicked ${this.state.count} times`;
	}
	render()
	{
		return(
			<div style = {styles.container}>
				<h2>Counter Without Hooks(Class Component)</h2>
				<p> Count : {this.state.count} </p>
				<button onClick = {() => this.setState({count : this.state.count + 1})}>
					Increment
				</button>
				<button onClick = {() => this.setState({count : this.state.count - 1})}>
					Decrement
				</button>
			</div>
		);
	}
}

const styles = {
	container:{
		border: "2px solid #ccc",   
		padding : "20px",
		margin : "20px",
		borderRadius : "10px",
	}
}

function App(){
	return(
		<div style = {{ display : "flex"}}>
			<h2> To demonstrate Importance of Hooks </h2>
			<CounterWithHooks/>
			<CounterWithoutHooks/>
		</div>
	);
}

export default App;



/*
	EXECUTION : 
			1.Refer Exectuion of exp-5a
			2.Place "import App from './exp9a';" in index.js
			3.From src folder, > npm start
*/

/*
	NOTE : 1.
		useEffect(() => {
  			// Your side effect logic here
		}, [dependencies]);
			-- when the dependency(count) changes the useEffect() gets executed
		--useEffect lets you run side effects in React components, like updating the DOM or fetching data, after render
	       
		2.constructor(),this.state,componentDidUpdate() can be used only in Class Component.
		3.
		     i. constructor() is the first method called when a class component is created.
		     ii. super() is required to access this inside the constructor.
		     iii. this.state sets the initial state — in this case, count starts at 0.
		     iv. For updation, this.setState({ count: this.state.count + 1 });
				- setState() is inbuilt method(inherited from React.Component)
		4.Unlike useEffect(() => {...}, [count]) which runs only when count changes, 
			componentDidUpdate() runs after every update, regardless of what caused it.
		
*/