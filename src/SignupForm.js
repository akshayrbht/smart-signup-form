import React, { useState } from "react";

function SignupForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errors = {};

    // Email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      errors.email = "Email is required";
    } else if (!emailRegex.test(email)) {
      errors.email = "Invalid email address";
    }

    // Password validation
    const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)[A-Za-z\d]{6,}$/;
    // Minimum 6 chars, at least 1 letter & 1 number
    if (!password) {
      errors.password = "Password is required";
    } else if (!passwordRegex.test(password)) {
      errors.password =
        "Password must be at least 6 characters and include letters & numbers";
    }

    setErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      alert(`Signup successful!\nEmail: ${email}`);
      setEmail("");
      setPassword("");
      setErrors({});
    }
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>Smart Signup Form</h1>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "10px" }}>
          <label>Email:</label>
          <br />
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{ padding: "5px", width: "250px" }}
          />
          {errors.email && (
            <div style={{ color: "red", marginTop: "5px" }}>{errors.email}</div>
          )}
        </div>

        <div style={{ marginBottom: "10px" }}>
          <label>Password:</label>
          <br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{ padding: "5px", width: "250px" }}
          />
          {errors.password && (
            <div style={{ color: "red", marginTop: "5px" }}>{errors.password}</div>
          )}
        </div>

        <button type="submit" style={{ padding: "5px 10px" }}>
          Sign Up
        </button>
      </form>
    </div>
  );
}

export default SignupForm;