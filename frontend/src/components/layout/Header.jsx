import "../CssFolder/Header.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Header({ searchTerm, setSearchTerm, setShowProfile, pendingTasks }) {

    const [showMenu, setShowMenu] = useState(false);

    const navigate = useNavigate();

    const user =
        JSON.parse(localStorage.getItem("user"));

    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        navigate("/");
    };
    const currentHour = new Date().getHours();

    let greeting = "Good Evening";

    if (currentHour < 12) {
        greeting = "Good Morning";
    }
    else if (currentHour < 18) {
        greeting = "Good Afternoon";
    }

    return (
        <header className="header">

            <div className="header-left">

                <h1>
                    {greeting},{" "}
                    {user?.name?.split(" ")[0]} 🌸
                </h1>

                <p>
                    {pendingTasks === 0
                        ? "All tasks completed 🎉"
                        : `You have ${pendingTasks} pending task${pendingTasks !== 1 ? "s" : ""} today ✨`
                    }
                </p>

            </div>

            <div className="header-right">

                <input
                    type="text"
                    placeholder="Search tasks..."
                    className="search-bar"
                    value={searchTerm}
                    onChange={(e) =>
                        setSearchTerm(e.target.value)
                    }
                />

                <div className="profile-wrapper">

                    <div
                        className="profile"
                        onClick={() =>
                            setShowMenu(!showMenu)
                        }
                    >
                        👩
                    </div>

                    {showMenu && (

                        <div className="profile-dropdown">

                            <div className="dropdown-user">

                                <strong>
                                    {user?.name}
                                </strong>

                                <span>
                                    {user?.email}
                                </span>

                            </div>

                            <button
                                className="dropdown-btn"
                                onClick={() => setShowProfile(true)}
                            >
                                👤 Profile
                            </button>

                            <button
                                className="dropdown-btn logout-btn"
                                onClick={handleLogout}
                            >
                                🚪 Logout
                            </button>

                        </div>

                    )}

                </div>

            </div>

        </header>
    );
}

export default Header;