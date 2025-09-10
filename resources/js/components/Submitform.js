import React, { useState } from "react";
import axios from "axios";

const SubmitForm = () => {
  const [formData, setFormData] = useState({
    fname: "",
    lname: "",
    email: "",
  });
  const [message, setMessage] = useState(""); // Success or error message
  const [loading, setLoading] = useState(false);

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await axios.post("/api/register", formData, {
        headers: {
          "X-CSRF-TOKEN": document.querySelector(
            'meta[name="csrf-token"]'
          )?.content,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      });

      setMessage("✅ Profile submitted successfully!");
      setFormData({ fname: "", lname: "", email: "" }); // ma-clear ang form
    } catch (error) {
      if (error.response) {
        const serverMessage =
          error.response.data?.errors
            ? Object.values(error.response.data.errors).flat().join(" ")
            : error.response.data?.message || "Error submitting form"; // like required jud ang fname
        setMessage(`❌ ${serverMessage}`); // na submit nimo ang request nya way respond ang server
      } else if (error.request) {
        setMessage("❌ No response from server. Check your connection."); // mao ni response
      } else {
        setMessage(`❌ Error: ${error.message}`);
      }
    } finally {
      setLoading(false);
    }

    // Clear message after 2.5 seconds
    setTimeout(() => setMessage(""), 2500);
  };

  return (
    <div style={{ maxWidth: "400px", margin: "30px auto", fontFamily: "Arial, sans-serif" }}>
      <h2 style={{ textAlign: "center" }}>Add New Profile</h2>

      {message && (
        <p
          style={{
            background: message.includes("✅") ? "#d4edda" : "#f8d7da",
            color: message.includes("✅") ? "#155724" : "#721c24",
            padding: "10px",
            borderRadius: "5px",
            textAlign: "center",
            marginBottom: "15px",
            border: `1px solid ${message.includes("✅") ? "#c3e6cb" : "#f5c6cb"}`,
          }}
        >
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit}>
        <label>First Name:</label>
        <input
          type="text"
          name="fname"
          value={formData.fname}
          onChange={handleChange}
          placeholder="Enter your first name"
          required
          style={{ width: "100%", padding: "8px", margin: "5px 0 10px 0", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <label>Last Name:</label>
        <input
          type="text"
          name="lname"
          value={formData.lname}
          onChange={handleChange}
          placeholder="Enter your last name"
          required
          style={{ width: "100%", padding: "8px", margin: "5px 0 10px 0", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <label>Email:</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter your email"
          required
          style={{ width: "100%", padding: "8px", margin: "5px 0 15px 0", borderRadius: "4px", border: "1px solid #ccc" }}
        />

        <button
          type="submit"
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            background: loading ? "#6c757d" : "#007bff",
            color: "#fff",
            border: "none",
            borderRadius: "4px",
            cursor: loading ? "not-allowed" : "pointer",
            fontSize: "16px",
          }}
        >
          {loading ? "Submitting..." : "Submit"}
        </button>
      </form>
    </div>
  );
};

export default SubmitForm;
