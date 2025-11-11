const express = require('express');
const app = express();


app.use(express.urlencoded({extended:true}));

const session = require('express-session');
app.use(
	session({
		secret:"mySecretKey",
		resave: false,
		saveUninitialized : true,
		cookie :{maxAge : 60000}
	})
);

const isAuthenticated = (req,res,next) =>{
	if(req.session.user)
		next();
	else
		res.send(`<p>Please Login again <a href='/'> Login </a></p>`);
};

const user = {
	username : 'Adi',
	password : '12345'
};

app.get('/',(req,res)=>{
	res.send(`
		<h2>Login Form</h2>
		<form action='/login' method='POST'>
			Username : <input type=text name=username> <br><br>
			Password : <input type=password name=password> <br><br>
		
			<button type=submit> Login </button> 
		</form>	
	`);	
});

app.post('/login',(req,res)=>{
	const {username,password} = req.body;

	if(user.username == username && user.password == password)
	{
		req.session.user = user;
		res.send(`Welcome ${user.username}, <a href='/dashboard'>Go to Dashboard</a>`);
	}
	else
	{
		res.send(`Invalid Credintials`)
	}
});

app.get('/dashboard',isAuthenticated,(req,res)=>{
	res.send(
		`<h2>You have accessed a secured dashboard</h2>
		<a href='/logout'> Logout </a>	
	`);

});

app.get('/logout',(req,res)=>{
	req.session.destroy((err)=>{
		if(err)
			return res.send(`Error`);

		res.send(`You are logged out.
			<a href='/'>Login Again</a>`);

	})
});

const PORT = 3000;
app.listen(PORT,()=>{
	console.log(`Server is running at http://localhost:${3000}/`);
});