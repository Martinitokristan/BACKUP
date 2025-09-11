import React, { useState } from "react";
import axios from "axios";
import "../../sass/Submitform.scss";

const SubmitForm = () => {
    const [formData, setFormData] = useState({
        fname: "",
        lname: "",
        email: "",
    });
    const [message, setMessage] = useState("");
    const [loading, setLoading] = useState(false);

    // Handle input change
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    
    const navigateToProfiles = () => {
        window.location.href = '/profilelist';
    };

    // Handle form submit
    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("");

        try {
            await axios.post("/api/submit", formData, {
                headers: {
                    "X-CSRF-TOKEN": document.querySelector(
                        'meta[name="csrf-token"]'
                    )?.content,
                    "Content-Type": "application/json",
                    Accept: "application/json",
                },
            });

            setMessage("✅ Profile submitted successfully!");
            setFormData({ fname: "", lname: "", email: "" });
        } catch (error) {
            if (error.response) {
                const serverMessage = error.response.data?.errors
                    ? Object.values(error.response.data.errors).flat().join(" ")
                    : error.response.data?.message || "Error submitting form";
                setMessage(`❌ ${serverMessage}`);
            } else if (error.request) {
                setMessage(
                    "❌ No response from server. Check your connection."
                );
            } else {
                setMessage(`❌ Error: ${error.message}`);
            }
        } finally {
            setLoading(false);
        }

        setTimeout(() => setMessage(""), 3000);
    };

    return (
        <div>
            
            <button 
                type="button" 
                className="view-profiles-btn-header"
                onClick={navigateToProfiles}
            >
                View All Profiles
            </button>
            
            <div className="form-container">
                <h2>Add New Profile</h2>

                {message && (
                    <p
                        className={`message ${
                            message.includes("✅") ? "success" : "error"
                        }`}
                    >
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit}>
                    <label>First Name</label>
                    <input
                        type="text"
                        name="fname"
                        value={formData.fname}
                        onChange={handleChange}
                        placeholder="Enter your first name"
                        required
                    />

                    <label>Last Name</label>
                    <input
                        type="text"
                        name="lname"
                        value={formData.lname}
                        onChange={handleChange}
                        placeholder="Enter your last name"
                        required
                    />

                    <label>Email</label>
                    <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                        required
                    />

                    <div className="button-group">
                        <button type="Add Profile" disabled={loading}>
                            {loading ? "Adding..." : "Add Profile"}
                        </button>
                    </div>
                    
                </form>
            </div>
        </div>
    );
};

export default SubmitForm;
