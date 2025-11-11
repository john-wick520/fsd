import React from "react";

function User(props)
{
	return(
		<div>
			<h4>Function Component</h4>
			<p> Your name is {props.name} </p>
			<p> Your age is {props.age} </p>
		</div>	
	);
} 

class Product extends React.Component
{
	render()
	{
		return(
			<div>
				<h4>Class Component</h4>
				<p>Product Name: {this.props.name}</p>
				<p>Product Price: {this.props.price}</p>
			</div>
		);	
	}
}

function App()
{
	return(
		<div>
		
			<User name="Adi" age="20"/>
			
			<Product name="SmartPhone" price="$899"/>

			<div>
				<h4>Nested Component</h4>
	
				<User name="Reddy" age="19"/>
				<Product name="Laptop" price="$1899"/>

			</div>
			
		</div>
		
	);
}

export default App;