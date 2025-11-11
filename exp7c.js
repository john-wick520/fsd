import React, {useState} from "react";

function FormExample(){
	//State to store form data
	const [formData, setFormData] = useState({
		name: "",
		email: "",
		gender: "",
		skills:[],
		country:"",
		comments:"",
	});

	//Handle input change for all field types
	const handleChange = (e) => {
		const { name,value,type,checked } = e.target;   //name -> name/email/gender/..
		
		//Handle checkboxes seperately
		if(type === "checkbox"){
			setFormData((prevData) => {
				const updatedSkills = checked 
				  ? [...prevData.skills,value]  // Add skill if checked
			          : prevData.skills.filter((skill) => skill !== value); // Remove if unchecked

				return {...prevData, skills: updatedSkills };
			});
		} else {
			setFormData({
				...formData,   // Copy existing form data
				[name]: value	// Update the specific field
			});
		}
	};

	//Handle form submission
	const handleSubmit = (e) => {
		e.preventDefault(); //Prevent page reload
		alert("Form Submitted! Check console for data.");
		console.log("Form Data: ", formData);
	}

	return(
		<div style = {{maxWidth: "500px", margin: "30px auto"}}>
			<h2 style = {{ textAlign : "center"}}>
				React Form Example
			</h2>

			<form onSubmit = {handleSubmit}>
				{/* Text Input */}
				<label>
					Name: 
					<input
					    type = "text"
					    name = "name"
					    value = {formData.name}
					    onChange = {handleChange}
					    required
					/>
				</label>
				<br/><br/>
			
				{/* Email Input */}
				<label>
					Email:
					<input
					    type = "email"
					    name = "email"
					    value = {formData.email}
					    onChange = {handleChange}
					    required
					/>
				</label>
				<br/><br/>

				{/* Radio Buttons */}
				<label> Gender: </label> <br/>
				<label>
					<input
					    type = "radio"
					    name = "gender"
					    value = "Male"
					    checked = {formData.gender === "Male"}
					    onChange = {handleChange}
					/>
					Male
				</label>
				<label style = {{marginLeft : "10px"}}>
					<input
					    type = "radio"
					    name = "gender"
					    value = "Female"
					    checked = {formData.gender === "Female"}
					    onChange = {handleChange}
					/>
					Female
				</label>
				<br/><br/>
			
				{/* Check Boxes */}
				<label> Skills: </label><br/>
				<label>
					<input
					    type = "checkbox"
					    name = "skills"
					    value = "React"
					    checked = {formData.skills.includes("React")}
					    onChange = {handleChange}
					/>
					React
				</label>
				<label style = {{marginLeft : "10px"}}>
					<input
					    type = "checkbox"
					    name = "skills"
					    value = "Node.js"
					    checked = {formData.skills.includes("Node.js")}
					    onChange = {handleChange}
					/>
					Node.js
				</label>
				<label style = {{marginLeft : "10px"}}>
					<input
					    type = "checkbox"
					    name = "skills"
					    value = "Python"
					    checked = {formData.skills.includes("Python")}
					    onChange = {handleChange}
					/>
					Python
				</label>
				<br/><br/>

				{/* Dropdown */}
				<label>
					Country :
					<select
					    name = "country"
					    value = {formData.country}
					    onChange = {handleChange}
					    required
					>
					  <option value = ""> Select Country </option>
					  <option value = "India"> India </option>
					  <option value = "USA"> USA </option>
					  <option value = "UK"> UK </option>
					</select>
				</label>
				<br/><br/>
			
				{/* Text Area */}
				<label>
					Comments:
					<textarea
					    name = "comments"
					    value = {formData.comments}
					    onChange = {handleChange}
					    rows = "3"
					    placeholder = "Enter your feedback"
					/>
				</label>
				<br/><br/>

				{/* Submit Button */}
				<button type = "submit" >
					Submit
				</button>		
			</form>
		</div>
	);
}

export default FormExample;

/*
	EXECUTION : 
				1.Refer Execution of exp-5a
				2.Place "import FormExample from './exp7c';" in index.js
				3.Place 
					root.render(
  						<React.StrictMode>
    							<FormExample />    -- Correct Component, default <App />
  						</React.StrictMode>
					);
				4.From src folder, > npm start
*/


/*
	NOTE : 
		1.See behaviour of CheckBox Flow
		2.In Gender, checked also have similar behaviour as checkboxes
			browser handles first -> handleChange -> reverify checked 

*/
/*
  ✅ Checkbox Flow Explained:

  In JSX, we use `checked={formData.skills.includes("React")}` to control whether a checkbox appears ticked.
  This reflects the current state — if "React" is in the skills array, the checkbox is checked.

  When a user clicks the checkbox:
  1. The browser automatically toggles the checkbox's visual state.
     - If it was unchecked, it becomes checked.
     - If it was checked, it becomes unchecked.

  2. The `onChange` event fires, and `handleChange` runs.
     - `e.target.checked` tells us the new state of the checkbox (true or false).
     - If `checked === true`, we add the value to the array.
     - If `checked === false`, we remove the value from the array.

  3. React updates the state with `setFormData`.
     - This triggers a re-render.
     - Now `formData.skills.includes("React")` reflects the updated state.
     - The checkbox stays checked or unchecked based on the new array.

  🔁 So even if "React" wasn't in the array before the click,
      the browser sends `checked = true` because it already toggled the box.
      React just catches up and re-renders to match that change.

  🧠 Key Insight:
  `checked` is the live status of the checkbox at the moment of interaction,
  not derived from React state — it's what the browser sends during the event.
*/

/*
  ✅ Radio Button Flow Explained:

  In JSX, we use `checked={formData.gender === "Male"}` to control whether a radio button appears selected.
  This reflects the current state — if `formData.gender` is "Male", the radio button is selected.

  When a user clicks a radio button:
  1. The browser automatically selects that radio button visually.
     - If another radio in the same group was selected, it gets deselected.
     - The clicked one becomes selected.

  2. The `onChange` event fires, and `handleChange` runs.
     - `e.target.checked` is `true` for the clicked radio.
     - `e.target.value` gives the selected value (e.g., "Male").
     - We update `formData.gender` with that value.

  3. React updates the state with `setFormData`.
     - This triggers a re-render.
     - Now `formData.gender === "Male"` is true.
     - The radio button stays selected based on the updated state.

  🔁 So even if `formData.gender` was empty before the click,
      the browser sends `checked = true` because it already selected the radio.
      React then updates the state to match and re-renders accordingly.

  🧠 Key Insight:
  `checked` is the live status of the radio button at the moment of interaction,
  not derived from React state — it's what the browser sends during the event.
*/