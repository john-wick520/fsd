import React from "react";


function App()
{
	const employees = [
		{id:1, name: "Adi", role: "Developer", salary: 70000},
		{id:2, name: "Reddy", role: "Coder", salary: 89999},
		{id:3, name: "Adi", role: "Developer", salary: 70000},
		{id:4, name: "Reddy", role: "Coder", salary: 89999},
	];

	return(
		<div className = 'app-container'>
		   	<h1 className="title"> Employee Details </h1>
			<table className = 'employee-table'>
				<thead>
					<tr>
						<th>Id</th>
						<th>Name</th>
						<th>Role</th>
						<th>Salary</th>
					</tr>
				</thead>

				<tbody>
					{employees.map((e)=>(
					    <tr>
						<td> {e.id} </td>
						<td> {e.name} </td>
						<td> {e.role} </td>
						<td> {e.salary.toLocaleString()} </td>
					   </tr>
					 ))
					}
				</tbody>
			</table>

			<button className="btn">Download Report</button>
		</div>
	);
}

export default App;