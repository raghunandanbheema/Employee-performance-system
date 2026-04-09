import React from "react";

export default function EmployeeForm({
  formData,
  setFormData,
  handleSubmit,
  isEdit,
  setIsFormOpen,
}) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: name === "performanceScore" ? Number(value) : value,
    });
  };

  return (
    <div style={{ marginTop: "20px", border: "1px solid gray", padding: "10px" }}>
      <h3>{isEdit ? "Edit Employee" : "Add Employee"}</h3>

      <form onSubmit={handleSubmit}>
        <input
          name="name"
          placeholder="Name"
          value={formData.name}
          onChange={handleChange}
        />
        <br />

        <input
          name="department"
          placeholder="Department"
          value={formData.department}
          onChange={handleChange}
        />
        <br />

        <input
          name="performanceScore"
          type="number"
          placeholder="Score"
          value={formData.performanceScore}
          onChange={handleChange}
        />
        <br />

        <input
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />
        <br />

        <button type="submit">
          {isEdit ? "Update" : "Add"}
        </button>

        <button type="button" onClick={() => setIsFormOpen(false)}>
          Cancel
        </button>
      </form>
    </div>
  );
}