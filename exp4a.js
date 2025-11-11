const express = require('express');
const app = express();

const mongoose = require('mongoose');
const bodyParser = require('body-parser');

app.use(bodyParser.json());

mongoose.connect("mongodb://127.0.0.1:27017/",{
	useNewURLParser : true,
	useUnifiedTopology : true
})
.then(() => {console.log('Mongodb successfully connected')})
.catch((err) => {console.log('connection error : ',err)})

const userSchema = new mongoose.Schema({
	name : String,
	email : String,
	age : Number
});

const User = mongoose.model("User",userSchema);


app.post('/user',async (req,res)=>{
	try{
		const newUser = new User(req.body);
		const savedUser = await newUser.save();
		res.json(savedUser);
 
	}catch(err){
		res.status(500).json({error:err.message});
	}
});

app.get('/users', async (req,res)=>{
	try{
		const users = await User.find();
		res.json(users);
 
	}catch(err){
		res.status(500).json({error:err.message});
	}
});


app.get('/user/:id',async (req,res)=>{
	try{
		const user = await User.findById(req.params.id);
		if(!user)
			res.status(404).json({message:"User not Found"});
		res.json(user);
	}catch(err){
		res.status(500).json({error:err.message});
	}
});

app.put('/user/:id',async (req,res)=>{
	try{
		const updatedUser = await User.findByIdAndUpdate(
			req.params.id,
			req.body,
			{new:true}
		);
		if(!updatedUser)
			res.status(404).json({message:"User not Found"});
		res.json({message:"Updated Succesfully",updatedUser});
	}catch(err){
		res.status(500).json({error:err.message});
	}
});

app.delete('/user/:id',async (req,res)=>{
	try{
		const deletedUser = await User.findByIdAndDelete(req.params.id);
		if(!deletedUser)
			res.status(404).json({message:"User not Found"});
		res.json({message:"Deleted Succesfully",deletedUser});

	}catch(err){
		res.status(500).json({error:err.message});
	}
});


const PORT = 3000;
app.listen(PORT,()=>{
	console.log(`Server is running at http://localhost:${PORT}/`);
})