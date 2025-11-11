const express = require('express');
const app = express();

app.use((req,res,next)=>{
	console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
	next();
});


const checkAPIKey = (req,res,next) => {
	if(req.query.apiKey == '12345')
		next();
	else
		res.send(`<h2> Invalid API Key </h2>`);
};

app.get('/',(req,res)=>{
	res.send(`<h2> This is public route </h2>`);
});

app.get('/secure',checkAPIKey,(req,res)=>{
	res.send('This is protected route');
});


const PORT = 3000;
app.listen(PORT,()=>{
	console.log(`Server is running at http://localhost:${PORT}/ `);
});