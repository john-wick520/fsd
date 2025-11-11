import React,{useState} from "react";

function App(){

	const [students,setStudents] = useState([
		{id : 1 , name : "Adi", course : "CSE", grade : "95"},
		{id : 2 , name : "Easwar", course : "AI", grade : "88"},
		{id : 3 , name : "Reddy", course : "FSD", grade : "100"}	
	]);

	const [searchTerm,setSearchTerm] = useState("");
	const [sortBy, setSortBy] = useState("name");
	
	const filteredStudents = students.filter( (student) => student.name.toLowerCase().includes(searchTerm.toLowerCase()));

	const sortedStudents = [...filteredStudents].sort((a,b)=>{
		if(sortBy === "name")
			return a.name.localeCompare(b.name);
		else if(sortBy === "grade")
			return b.grade-a.grade;
		else
			return a.course.localeCompare(b.course);
	});

	return(
		<div>
			<h2> List Rendering Example </h2>
			<input
				type = 'text'
				value = {searchTerm}
				onChange = {(e)=> setSearchTerm(e.target.value)}
				placeholder = "Enter your name"
			/>

			<select
				value = {sortBy}
				onChange = {(e) => setSortBy(e.target.value)}
			>
				<option value = "name">Name</option>
				<option value = "grade">Grade</option>
				<option value = "course">Course</option>
			</select>

			<ol >
				{sortedStudents.length>0 ? (
					sortedStudents.map((student) => (
						<li key = {student.id}> 
							<b>{student.name}</b> - {student.course} - {student.grade}
						</li>
				  ))):(
					<p> No students Found </p>
				)}
			</ol>
		</div>	
	);
} 
export default App;