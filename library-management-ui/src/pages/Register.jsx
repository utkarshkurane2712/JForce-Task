import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        username: "",
        email: "",
        fullName: "",
        password: "",
        roleId: 2
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleRegister = async () => {

        try {

            await registerUser(formData);

            alert("Registration Successful");

            navigate("/");

        } catch (error) {

            console.log(error);

            alert("Registration Failed");
        }
    };

    return (
        <div className="container mt-5">

            <div className="card p-4">

                <h2 className="text-center mb-4">
                    Register
                </h2>

                <input
                    type="text"
                    className="form-control mb-3"
                    name="username"
                    placeholder="Username"
                    onChange={handleChange}
                />

                <input
                    type="text"
                    className="form-control mb-3"
                    name="fullName"
                    placeholder="Full Name"
                    onChange={handleChange}
                />

                <input
                    type="email"
                    className="form-control mb-3"
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <input
                    type="password"
                    className="form-control mb-3"
                    name="password"
                    placeholder="Password"
                    onChange={handleChange}
                />

                <select
                    className="form-select mb-3"
                    name="roleId"
                    onChange={handleChange}
                >
                    <option value="2">
                        User
                    </option>

                    <option value="1">
                        Admin
                    </option>
                </select>

                <button
                    className="btn btn-success"
                    onClick={handleRegister}
                >
                    Register
                </button>

                <div className="mt-3 text-center">
                    Already have an account?
                    <Link to="/">
                        Login
                    </Link>
                </div>

            </div>

        </div>
    );
}

export default Register;