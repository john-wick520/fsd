const express =  require('express');
const app = express();

app.use(express.urlencoded({extended:true}));

const path = require('path');

app.get('/',(req,res)=>{
	res.sendFile(path.join(__dirname,'form.html'));
});

app.post('/submit',(req,res)=>{
	const {name,email,message} = req.body;
	
	res.send(`
		<h2> Form Successfully Submitted </h2>
		<p> Name : <b> ${name} </b> </p>
		<p> Email : <b> ${email} </b> </p>
		<p> Message : <b> ${message} </b> </p>
	`);
});

const PORT = 3000;
app.listen(PORT,()=>{
	console.log(`Server is running at http://localhost:${PORT}/`);
});