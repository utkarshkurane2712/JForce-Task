import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { loginUser } from "../services/authService";

function Login() {

    const navigate = useNavigate();

    const [loginData, setLoginData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {

        setLoginData({
            ...loginData,
            [e.target.name]: e.target.value
        });
    };

    const handleLogin = async () => {

        try {

            const response = await loginUser(loginData);

            const user = response.data;

            alert(user.message);

            if (
                user.message === "Email or Password Wrong" ||
                !user.roleId
            ) {
                return;
            }

            localStorage.setItem(
                "user",
                JSON.stringify(user)
            );

            if (user.roleId === 1) {

                navigate("/admin-dashboard");

            } else if (user.roleId === 2) {

                navigate("/user-dashboard");

            } else {

                alert("Invalid User Role");
            }

        } catch (error) {

            console.error(error);

            alert("Login Failed");
        }
    };

    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card shadow p-4">

                        <h2 className="text-center mb-4">
                            Library Login
                        </h2>

                        <input
                            type="email"
                            className="form-control mb-3"
                            name="email"
                            placeholder="Enter Email"
                            value={loginData.email}
                            onChange={handleChange}
                        />

                        <input
                            type="password"
                            className="form-control mb-3"
                            name="password"
                            placeholder="Enter Password"
                            value={loginData.password}
                            onChange={handleChange}
                        />

                        <button
                            className="btn btn-primary w-100"
                            onClick={handleLogin}
                        >
                            Login
                        </button>

                        <div className="text-center mt-3">

                            <Link to="/register">
                                Add New User
                            </Link>

                        </div>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;