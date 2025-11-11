import React,{useState} from "react";

function AdminDashboard(){
	return(
		<div>
			<h2>Admin Dashboard</h2>
			<p>Add/Remove Users</p>
		</div>
	);
}

function UserDashboard(){
	return(
		<div>
			<h2>User Dashboard</h2>
			<p>Manage Profile,Settings</p>
		</div>
	);
}

function GuestView(){
	return(
		<div>
			<h2>Guest View</h2>
			<p>Login as Admin/User to access the things.</p>
		</div>
	);
}

function App(){
	const [isLoggedIn,setIsLoggedIn] = useState(false);
	const [role,setRole] = useState("guest");
	const [darkMode,setDarkMode] = useState(false);

	const handleLogin = (selectedRole) => {
		setIsLoggedIn(true);
		setRole(selectedRole);
	};

	const handleLogout = () =>{
		setIsLoggedIn(false);
		setRole("guest");
	};

	const themeStyles = {
		backgroundColor : darkMode? "black" : "white",
		color : darkMode ? "white" : "black",
		textAlign : "center",
		padding : "50px",
		minHeight : "100vh"
	};

	const renderDashboard = () => {
		if(!isLoggedIn) return <GuestView/>;
		if(role === "Admin")
			return <AdminDashboard/>;
		if(role === "User")
			return <UserDashboard/>;
	};

	return(
		<div style = {themeStyles}>
			<h1> Conditional Rendering Example </h1>
			
			<button onClick = {()=>setDarkMode(!darkMode)}>
				Toggle {darkMode? "Light Theme": "Dark Theme"}
			</button>


			{!isLoggedIn ? (
				<div>
				<h3>Select a role to login:</h3>
				
				<button onClick = {()=>handleLogin("Admin")}>
					Log in As Admin
				</button>

				<button onClick = {()=>handleLogin("User")}>
					Log in As User
				</button>
				</div>
				
			  ):(
				<div>
				<p>Logged In As: <b>{role}</b></p>
				<button onClick = {handleLogout}>
					Logout
				</button>
				</div>
			  )
			}

			{renderDashboard()}
		</div>
	);
}

export default App;