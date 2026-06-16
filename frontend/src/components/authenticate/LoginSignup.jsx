import { useState } from "react";
import axios from "axios";
import "../CssFolder/LoginSignup.css";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function LoginSignup() {
    const [isLogin, setIsLogin] = useState(true);
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleSubmit = async () => {
        try {

            if (isLogin) {

                const response = await axios.post(
                    "http://localhost:5000/api/auth/login",
                    {
                        email,
                        password,
                    }
                );

                localStorage.setItem(
                    "token",
                    response.data.token
                );

                localStorage.setItem(
                    "user",
                    JSON.stringify(response.data.user)
                );

                navigate("/dashboard");

            } else {

                await axios.post(
                    "http://localhost:5000/api/auth/signup",
                    {
                        name,
                        email,
                        password,
                    }
                );

                // alert("Signup Successful");

                setIsLogin(true);
            }

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }
    };
    useEffect(() => {

        const token =
            localStorage.getItem("token");

        if (token) {
            navigate("/dashboard");
        }

    }, []);

    return (
        <div className="auth-page">

            <div className="auth-card">

                <h1>BloomTasks 🌸</h1>

                <p>
                    Stay productive and keep blooming 🌱
                </p>

                <div className="auth-toggle">

                    <button
                        className={isLogin ? "active" : ""}
                        onClick={() => setIsLogin(true)}
                    >
                        Login
                    </button>

                    <button
                        className={!isLogin ? "active" : ""}
                        onClick={() => setIsLogin(false)}
                    >
                        Sign Up
                    </button>

                </div>

                {!isLogin && (

                    <input
                        type="text"
                        placeholder="Full Name"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                    />

                )}

                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) =>
                        setEmail(e.target.value)
                    }
                />

                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) =>
                        setPassword(e.target.value)
                    }
                />

                <button
                    className="auth-btn"
                    onClick={handleSubmit}
                >
                    {isLogin ? "Login" : "Create Account"}
                </button>

            </div>

        </div>
    );
}

export default LoginSignup;