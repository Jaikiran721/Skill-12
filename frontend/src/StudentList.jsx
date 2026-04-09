import axios from "axios";
import { useEffect, useState } from "react";

const StudentList = () => {
  const [students, setStudents] = useState([]);

  const fetchData = () => {
    axios.get("http://localhost:8080/students")
      .then((res) => {
        console.log(res.data); // 🔥 DEBUG
        setStudents(res.data);
      });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const deleteStudent = (id) => {
    axios.delete(`http://localhost:8080/students/${id}`)
      .then(() => fetchData());
  };

  return (
    <div>
      <h2>Student List</h2>

      {students.length === 0 ? (
        <p>No students available</p>
      ) : (
        students.map((s) => (
          <p key={s.id}>
            {s.name} - {s.email} - {s.course}
            <button onClick={() => deleteStudent(s.id)}>Delete</button>
          </p>
        ))
      )}
    </div>
  );
};

export default StudentList;