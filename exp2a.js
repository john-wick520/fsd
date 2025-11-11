const express = require('express');
const app = express();

app.set('view engine','ejs');

const path = require('path');
app.set('views',path.join(__dirname,'views'));

app.get('/',(req,res)=>{
	res.render('index',{title:'Home Page',message:'This is Home Page'});
});

app.get('/about',(req,res)=>{
	res.render('about',{title:'About Page',description:'This is About Page'});
});

const PORT = 3000;
app.listen(PORT,()=>{
	console.log(`Server is running at http://localhost:${PORT}/`);
});