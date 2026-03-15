import React, { useState } from "react";

function App() {

  const [student, setStudent] = useState({
    name: "",
    age: "",
    course: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setStudent({
      ...student,
      [name]: value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      "Name: " + student.name +
      "\nAge: " + student.age +
      "\nCourse: " + student.course
    );
  };

  return (
    <div style={{textAlign:"center", marginTop:"50px"}}>

      <h2>Student Form using useState Object</h2>

      <form onSubmit={handleSubmit}>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={student.name}
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="number"
          name="age"
          placeholder="Enter Age"
          value={student.age}
          onChange={handleChange}
        />

        <br/><br/>

        <input
          type="text"
          name="course"
          placeholder="Enter Course"
          value={student.course}
          onChange={handleChange}
        />

        <br/><br/>

        <button type="submit">Submit</button>

      </form>

    </div>
  );
}

export default App;