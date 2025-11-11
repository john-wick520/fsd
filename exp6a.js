import React, {useState} from "react";

function Product(props)
{
	return(
		<div style = {{padding : "5px", border: "1px solid gray", margin : "10px" }}>
			<h3>{props.name}</h3>
			<h4> Price : {props.price} </h4>
			<button onClick = {() => props.onAdd(props)}>Add to Cart</button>
		</div>
	);
}

function App()
{
	const [cart,setCart] = useState([]);
	
	const products = [
		{id:1, name:"SmartPhone", price:"$89999"},
		{id:2, name:"Laptop", price:"$189999"},
		{id:3, name:"Charger", price:"$999"},
	];

	const addToCart = (product) =>{
		setCart([...cart,product]);
	};

	return(
		<div>
			<h1 style = {{ textAlign : "center"}}> Shopping Cart Example </h1>
			

			<h2>Products</h2>
			{ products.map((product) => (
				<Product
					key = {product.id}
					id = {product.id}
					name = {product.name}
					price = {product.price}
					onAdd = {addToCart}
				/>
			  ))
			}

			<h4>Your Cart</h4>
			{(cart.length === 0)?
				<p> No Items in cart </p>
			  :(
				<ul>
					{cart.map((product)=>(
						<li key={product.id}> {product.name} - {product.price} </li>	
				   	  ))
					}
				</ul>
			   )
			}
		</div>
	);
}

export default App;