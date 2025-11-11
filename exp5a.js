import React from "react";

function App(){
	return(
		<div>
			<h1>Basic HTML Program</h1>
			<h2>Written in React</h2>
			<h3>My First React Program</h3>

			<p>This is a basic <strong> React </strong> Program</p>
			<a href="https://www.google.com/" target="_blank">Visit Google</a>

			<ol>
				<li>Ordered Item 1</li>
				<li>Ordered Item 2</li>				
			</ol>
			<ul>
				<li>Unordered Item 1</li>
				<li>Unordered Item 1</li>				
			</ul>

			<table border="1">
				<thead>
					<tr>
						<th>Name</th>
						<th>Role</th>
					</tr>
				</thead>
				<tbody>
					<tr>
						<td>Adi</td>
						<td>Developer</td>
					</tr>

					<tr>
						<td>Reddy</td>
						<td>Coder</td>
					</tr>
				
				</tbody>
			</table>


			<form>
				Name : <input type = "text" /> <br/><br/>
				Email: <input type = "email" /> <br/><br/>

				<button type = "submit"> Submit </button>
			</form>
		
			<img src="https://www.hollywoodreporter.com/wp-content/uploads/2012/12/img_logo_blue.jpg?w=2000&h=1126&crop=1" alt="Alternative text"/>
			<video width="200" height="200" controls>
				<source src="https://www.pexels.com/download/video/34288415/"/>
				Browser not supports video
			</video>

			<header>
				<h3>Semanatic Elements</h3>
			</header>
			<nav>
				<a href="#">Home</a>
				<a href="#">About</a>
			</nav>
			<main>
				<section>
					Inside a Section
				</section>
				<article>
					Inside a article
				</article>
			</main>
			<aside>
				From aside tag
			</aside>
			<footer>
				&copy; All Rights Reserved.
			</footer>
		</div>
	);
}

export default App;