import React from "react";
import {BrowserRouter as Router,Routes,Route,Link} from "react-router-dom";

import Home from './8aHome.js';
import About from './8aAbout.js';
import Contact from './8aContact.js'

function App()
{
	return(
		<Router>
			<div style = {{textAlign:"center"}}>
				<h2> React Router Example </h2>
				<nav>
					<Link to = "/"> Home </Link> |
					<Link to = "/about"> About </Link> |
					<Link to = "/contact"> Contact </Link>
				</nav>
				
				<Routes>
					<Route path = "/" element = <Home /> />
					<Route path = "/about" element = <About /> />
					<Route path = "/contact" element = <Contact /> />
				</Routes>
			</div>
		</Router>
	);
}

export default App;

