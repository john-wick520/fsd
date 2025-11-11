const express = require('express');
const app = express();

const session = require('express-session');
const cookieParser = require('cookie-parser');

app.use(cookieParser());

app.use(
	session({
		secret : "mySecretKey",
		resave : false,
		saveUninitialized : true,
		cookie : {
			maxAge : 60000
		}
	})
);

app.get('/',(req,res)=>{
	if(!req.session.views)
	{
		req.session.views = 1;
		res.send('Welcome this is your first visit');
	}
	else
	{
		req.session.views++;
		res.send(`You visited ${req.session.views} times`);
	}
});


app.get('/setCookie',(req,res)=>{
	res.cookie("username","adi",{
		maxAge : 60000,
		httpOnly : true
	});
	res.send(`Cookie set successfully`);
});

app.get('/getCookies',(req,res)=>{
	res.send(`cookies:${JSON.stringify(req.cookies)}`);
});

app.get('/logout',(req,res)=>{
	req.session.destroy((err)=>{
		if(err)
			res.send('Error destroying cookies');
		res.clearCookie("connect.sid");
		res.clearCookie("username");
		res.send("cookies deleted successfully");
	});
	
});


const PORT = 3000;
app.listen(PORT,()=>{
	console.log(`Server is running at http://localhost:${PORT}/`);
});