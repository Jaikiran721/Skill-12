import { useState } from "react";
import AddStudent from "./AddStudent";
import StudentList from "./StudentList";

function App() {
  const [refresh, setRefresh] = useState(false);

  return (
    <>
      <h1>Student Management</h1>
      <AddStudent refresh={() => setRefresh(!refresh)} />
      <StudentList key={refresh} />
    </>
  );
}

export default App;