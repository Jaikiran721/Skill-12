import { useState } from "react";
import axios from "axios";

const AddStudent = ({ refresh }) => {
  const [student, setStudent] = useState({
    name: "",
    email: "",
    course: ""
  });

  const handleChange = (e) => {
    setStudent({ ...student, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!student.name || !student.email || !student.course) {
      alert("Fill all fields");
      return;
    }

    axios.post("http://localhost:8080/students", student)
      .then(() => {
        setStudent({ name: "", email: "", course: "" });
        refresh();
      });
  };

  return (
    <div>
      <h2>Add Student</h2>

      <input
        name="name"
        placeholder="Name"
        value={student.name}
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email"
        value={student.email}
        onChange={handleChange}
      />

      <input
        name="course"
        placeholder="Course"
        value={student.course}
        onChange={handleChange}
      />

      <button onClick={handleSubmit}>Add</button>
    </div>
  );
};

export default AddStudent;