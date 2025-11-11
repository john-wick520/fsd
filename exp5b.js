import React from "react";

function App()
{
	const user = {
		name : "Adi",
		age : 20,
		isAdmin: true,
		hobbies : ["reading","writing","coding"]
	};

	const products = [
		{id:1, name:"Smart Phone", price:899, inStock:true},
		{id:2, name:"Laptop", price:999, inStock:false},
		{id:3, name:"Key Board", price:799, inStock:true}
	];

	const formatPrice = (price) => {
		return new Intl.NumberFormat('en-US',{
			style : 'currency',
			currency : 'USD'
		}).format(price);
	};

	return(
		<div>
			<h2>Basic JSX Expressions</h2>
			<p>Welcome!,{user.name}</p>
			<p>Your are {user.age} years old.</p>
			<p>2+2={2+2}</p>
			<p>{formatPrice(products[0].price)}</p>
			<p>Current Time : {new Date().toISOString()}</p>
			
			

			<h2>Conditional Rendering</h2>
			<p> You are "{user.isAdmin?"Admin":"User"}" </p>
			
			{user.isAdmin && (<p>Welcome Admin!, You have full access</p> )}

			<p>
			{(()=>{
				if(user.age<18) return "Minor";
				else if(user.age>60) return "Senior";
		
				return "Adult";
			})()}
			</p>

			<h2>List Rendering</h2>
			<h3>Simple Array Mapping</h3>
			<h3> Hobbies </h3>
			<ul>
				{user.hobbies.map((hobbie,index)=>(
						<li key={index}> {hobbie} </li>
				))}
			</ul>
			
			<h3>Complex Object Mapping</h3>
			<h3> Products : </h3>
			<ol>

				{
					products.map(product=>(
						<li key={product.id}> <b>{product.name}</b> - {product.inStock?"In Stock": "Out Of Stock"}</li>
					))
				}	
			</ol>


			
			<h2>JSX Classes & Styles</h2>
			<div
				className = 'custom-div'
				style = {{
						backgroundColor : 'red',
						padding : '20px'
					}}
			>
				<p>Custom Styled Div</p>
			</div>

			
			<h2>Dynamic Attributes</h2>
			<button 
				disabled = {!user.isAdmin}
				onClick  = {()=>alert('Button Clicked')}
			>
				{user.isAdmin?"Admin Action":"Regular Action"}
			</button>


			<h2>JSX Fragments</h2>
			<>
				<p>No extra div needed</p>
			</>

			{/*JSX comments*/}
			<p> This is {''}<strong>spaced</strong>{''} text</p>
					
		</div>
	);
}

export default App;