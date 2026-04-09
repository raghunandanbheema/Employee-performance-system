import React, { useState, useEffect } from "react";
import axios from "axios";
import EmployeeForm from "./EmployeeForm";

const BASE_URL = "http://localhost:8083/employees";

const EMPTY_FORM = { id: null, name: "", department: "", performanceScore: "", email: "" };

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [formData, setFormData] = useState({ ...EMPTY_FORM });
  const [isEdit, setIsEdit] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [departmentSearch, setDepartmentSearch] = useState("");
  const [minScore, setMinScore] = useState("");
  const [maxScore, setMaxScore] = useState("");
  const [page, setPage] = useState(0);
  const [size] = useState(5);
  const [sortField, setSortField] = useState("id");
  const [sortDirection, setSortDirection] = useState("asc");
  const [totalPages, setTotalPages] = useState(0);

  const fetchEmployees = async () => {
    const res = await axios.get(BASE_URL, {
      params: { page, size, sort: `${sortField},${sortDirection}` },
    });
    setEmployees(res.data.content);
    setTotalPages(res.data.totalPages);
  };

  useEffect(() => {
    fetchEmployees();
  }, [page, sortField, sortDirection]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isEdit) {
      await axios.put(`${BASE_URL}/${formData.id}`, formData);
    } else {
      await axios.post(BASE_URL, formData);
    }
    setFormData(EMPTY_FORM);
    setIsEdit(false);
    setIsFormOpen(false);
    fetchEmployees();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${BASE_URL}/${id}`);
    fetchEmployees();
  };

  const searchByName = async () => {
    const res = await axios.get(`${BASE_URL}/search/name`, {
      params: { name: searchTerm },
    });
    setEmployees(res.data);
  };

  const filterByScore = async () => {
    const res = await axios.get(`${BASE_URL}/filter`, {
      params: { min: minScore, max: maxScore },
    });
    setEmployees(res.data);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Employee Management</h2>

      <button onClick={() => setIsFormOpen(true)}>Add Employee</button>

      <div style={{ marginTop: "10px" }}>
        <input
          placeholder="Search name"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button onClick={searchByName}>Search</button>
      </div>

      <div>
        <input
          type="number"
          placeholder="Min"
          value={minScore}
          onChange={(e) => setMinScore(e.target.value)}
        />
        <input
          type="number"
          placeholder="Max"
          value={maxScore}
          onChange={(e) => setMaxScore(e.target.value)}
        />
        <button onClick={filterByScore}>Filter</button>
      </div>

      {isFormOpen && (
        <EmployeeForm
          formData={formData}
          setFormData={setFormData}
          handleSubmit={handleSubmit}
          isEdit={isEdit}
          setIsFormOpen={setIsFormOpen}
        />
      )}

      <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Department</th>
            <th>Score</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map((emp) => (
            <tr key={emp.id}>
              <td>{emp.id}</td>
              <td>{emp.name}</td>
              <td>{emp.department}</td>
              <td>{emp.performanceScore}</td>
              <td>{emp.email}</td>
              <td>
                <button
                  onClick={() => {
                    setFormData(emp);
                    setIsEdit(true);
                    setIsFormOpen(true);
                  }}
                >
                  Edit
                </button>
                <button onClick={() => handleDelete(emp.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}