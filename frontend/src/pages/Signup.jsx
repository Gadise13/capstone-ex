import { useState } from "react";
import { Link } from "react-router-dom";
import { signup } from "../services/authService";
import "../styles/SignUp.css";

export default function SignUp() {
    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: ""
    });

    const handleChange = (e) => setForm({
        ...form, [e.target.name]: e.target.value
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        if(form.password !== form.confirmPassword){
            alert("Passwords do not match");
            return;
        }

        const payload = {
            firstName: form.firstName,
            lastName: form.lastName,
            email: form.email,
            password: form.password,
            user_role: form.role
        };

        try {
            await signup(payload);
            alert("Signup successful");
        } catch (err) {
            alert(err.message);
        }
    };

    return(
        <div className="signup-container">
            <div className="signup-card">
                <h1 className="signup-title">Welcome to NewCanadian</h1>
                <h2 className="signup-subtitle">Create your Account</h2>
                
                <form onSubmit={handleSubmit} className="signup-form"> 
                    <div className="form-group">
                        <label className="form-label" htmlFor="firstName">First Name</label>
                        <input
                            id="firstName"
                            name="firstName"
                            type="text"
                            className="form-input"
                            onChange={handleChange}
                            required
                            />
                    </div>
                    
                    <div className="form-group">
                        <label className="form-label"  htmlFor="lastName">Last Name</label>
                        <input
                            id="lastName" 
                            name="lastName"
                            type="text"
                            className="form-input"
                            onChange={handleChange}
                            required
                            />
                    </div>

                    <div className="form-group">
                        <label className="form-label"  htmlFor="email">Email</label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            className="form-input"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label"  htmlFor="password">Password</label>
                        <input
                            id="password"
                            name="password"
                            type="password"
                            className="form-input"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label className="form-label" htmlFor="email">Confirm Password</label>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type="password"
                            className="form-input"
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="role-group">
                        <span className="form-label">Role:</span>
                        <label className="radio-label">
                            <input
                                type="radio"
                                name="role"
                                value="newcomer"
                                onChange={handleChange}
                                required
                            />
                            <span>Newcomer</span>
                        </label>
                        <label className="radio-label">
                            <input
                                type="radio"
                                name="role"
                                value="volunteer"
                                onChange={handleChange}
                                required
                            />
                            <span>Volunteer</span>
                        </label>
                    </div>

                    <button type="submit" className="signup-button">Sign Up</button>
                </form>

                <p className="signin-link">
                    Already have an account? <Link to="/signin">Login</Link>
                </p>
            </div>
        </div>
    );
}