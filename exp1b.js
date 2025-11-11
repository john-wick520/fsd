const express = require('express');
const app = express();

const bodyParser = require('body-parser');
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({extended:true}));

let users = [
	{id:1,name:'adi',email:'adi@gmail.com'},
	{id:2,name:'dev',email:'dev@gmail.com'}
];

app.get('/users',(req,res)=>{
	res.json(users);
});

app.get('/user/:id',(req,res)=>{
	const userId = parseInt(req.params.id);
	
	const user = users.find(u => u.id == userId);
	if(!user)
		return res.status(404).json({message:'User not Found'});

	res.json(user);
});

app.post('/user',(req,res)=>{
	const {name,email} = req.body;
	if(!name || !email)
		return res.status(400).json({message:'Name and email are required'});

	const newUser = {
		id: users.length>0 ? users[users.length-1].id+1 : 1,
		name,
		email
	};

	users.push(newUser);
	res.status(201).json({message:'Successfully Inserted new User',newUser});
});

app.put('/user/:id',(req,res)=>{
	const {name,email} = req.body;
	
	const userId = parseInt(req.params.id);
	const userIndex = users.findIndex(u => u.id == userId);

	if(userIndex === -1)
		return res.status(404).json({message:'User not Found'});

	const updatedUser = {
		...users[userIndex],
		name : name || users[userIndex].name,
		email : email || users[userIndex].email
	};

	users[userIndex] = updatedUser;
	res.json({message:'Successfully updated the user',updatedUser});
});

app.delete('/user/:id',(req,res)=>{
	const userId = parseInt(req.params.id);
	
	const userIndex = users.findIndex(u => u.id == userId);
	if(userIndex === -1)
		return res.status(404).json({message:'User not Found'});

	const deletedUser = users[userIndex];	
	users = users.filter(u => u.id != userId);

	res.json({message:'Succesfully deleted User',deletedUser});	
});

const PORT = 3000;
app.listen(PORT,()=>{
	console.log(`Server is running at http://localhost:${PORT}/`);
});
