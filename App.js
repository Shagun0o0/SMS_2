import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    age: "",
    course: "",
    email: "",
  });

  const [search, setSearch] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = () => {
    fetch("http://localhost:5000/api/students")
      .then((res) => res.json())
      .then((data) => setStudents(data));
  };

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (editId) {
      fetch(`http://localhost:5000/api/students/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }).then(() => {
        setEditId(null);
        fetchStudents();
      });
    } else {
      fetch("http://localhost:5000/api/students", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }).then(() => fetchStudents());
    }

    setForm({ name: "", age: "", course: "", email: "" });
  };

  const deleteStudent = (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      fetch(`http://localhost:5000/api/students/${id}`, {
        method: "DELETE",
      }).then(() => fetchStudents());
    }
  };

  const editStudent = (student) => {
    setForm(student);
    setEditId(student._id);
  };

  const filteredStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ background: "#0f172a", minHeight: "100vh", padding: "30px", color: "white" }}>
      
      {/* HEADER */}
      <motion.h1
        className="text-center mb-4 fw-bold"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        🎓 Student Dashboard
      </motion.h1>

      {/* COUNT */}
      <motion.div
        className="text-center mb-3"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
      >
        <h5>Total Students: {students.length}</h5>
      </motion.div>

      {/* SEARCH */}
      <div className="container mb-4">
        <input
          className="form-control"
          placeholder="🔍 Search student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* FORM */}
      <motion.div
        className="card p-4 mb-4 mx-auto"
        style={{ maxWidth: "700px", borderRadius: "12px" }}
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <form onSubmit={handleSubmit}>
          <div className="row g-2">
            <input name="name" className="form-control" placeholder="Name" value={form.name} onChange={handleChange} />
            <input name="age" className="form-control" placeholder="Age" value={form.age} onChange={handleChange} />
            <input name="course" className="form-control" placeholder="Course" value={form.course} onChange={handleChange} />
            <input name="email" className="form-control" placeholder="Email" value={form.email} onChange={handleChange} />

            <motion.button
              className="btn btn-dark mt-2"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.9 }}
            >
              {editId ? "Update Student" : "Add Student"}
            </motion.button>
          </div>
        </form>
      </motion.div>

      {/* STUDENTS */}
      <div className="container">
        <div className="row">
          {filteredStudents.map((student) => (
            <motion.div
              key={student._id}
              className="col-md-4 mb-4"
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            >
              <div
                className="card shadow-sm p-3"
                style={{
                  borderRadius: "12px",
                  background: "#1e293b",
                  color: "white",
                }}
              >
                <h5>{student.name}</h5>
                <p className="text-light">{student.course}</p>
                <small>{student.email}</small>

                <div className="d-flex gap-2 mt-3">
                  <motion.button
                    className="btn btn-outline-info btn-sm"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => editStudent(student)}
                  >
                    Edit
                  </motion.button>

                  <motion.button
                    className="btn btn-outline-danger btn-sm"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    onClick={() => deleteStudent(student._id)}
                  >
                    Delete
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;