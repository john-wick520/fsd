const express = require('express');
const app = express();

app.get('/',(req,res)=>{
	res.send(`<h2>Basic Route</h2>`);
});

app.get('/user/:id',(req,res)=>{
	const userId = req.params.id;
	res.send(`<h2> Parameterized Route, with parameter(UserId) : ${userId} </h2>`);
});

app.get('/search',(req,res)=>{
	const {topic,subject} = req.query;
	res.send(`<h2> Query Parameterized Route: Searched for ${topic} of ${subject} </h2>`);
});

app.get('/build-url/:id',(req,res)=>{
	const userId = req.params.id;
	const url = `/profile/${userId}?show=summary`;
	res.send(`<h2>Built Url : For ${userId}, <a href='${url}'> Go To Profile </a></h2>`);
});

app.get('/profile/:id',(req,res)=>{
	const userId = req.params.id;
	const show = req.query.show;
	res.send(`<h2> User Id : ${userId} , Show : ${show}</h2>`);
});

app.listen(3000,()=>{
	console.log(`Server is running at http://localhost:3000/`);
});