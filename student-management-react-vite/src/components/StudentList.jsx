function StudentList({ students, deleteStudent }) {
  return (
    <div>
      <h2>Student List</h2>
      {students.length === 0 && <p>No students added</p>}
      <ul>
        {students.map((student) => (
          <li key={student.id}>
            {student.name} ({student.age})
            <button onClick={() => deleteStudent(student.id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default StudentList;
