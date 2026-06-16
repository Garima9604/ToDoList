import "../CssFolder/ProfileModal.css";
import { useEffect, useState } from "react";
import axios from "axios";

function ProfileModal({
    isOpen,
    onClose,
}) {

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [about, setAbout] = useState("");

    useEffect(() => {

        if (!isOpen) return;

        fetchProfile();

    }, [isOpen]);

    const fetchProfile = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await axios.get(
                "http://localhost:5000/api/auth/profile",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            setName(response.data.name);
            setEmail(response.data.email);
            setAbout(response.data.about || "");

        } catch (error) {

            console.error(error);

        }
    };

    const handleSave = async () => {

        try {

            const token =
                localStorage.getItem("token");

            const response = await axios.put(
                "http://localhost:5000/api/auth/profile",
                {
                    name,
                    about,
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            localStorage.setItem(
                "user",
                JSON.stringify({
                    ...JSON.parse(
                        localStorage.getItem("user")
                    ),
                    name: response.data.name,
                })
            );

            alert("Profile Updated");

            onClose();

        } catch (error) {

            console.error(error);

        }
    };

    if (!isOpen) return null;

    return (
        <div className="modal-overlay">

            <div className="profile-modal">

                <button
                    className="close-btn"
                    onClick={onClose}
                >
                    ✕
                </button>

                <h2>My Profile 🌸</h2>

                <div className="profile-avatar">

                    {name?.charAt(0)?.toUpperCase()}

                </div>

                <div className="form-group">

                    <label>Name</label>

                    <input
                        type="text"
                        value={name}
                        onChange={(e) =>
                            setName(e.target.value)
                        }
                    />

                </div>

                <div className="form-group">

                    <label>Email</label>

                    <input
                        type="email"
                        value={email}
                        disabled
                    />

                </div>

                <div className="form-group">

                    <label>About Me</label>

                    <textarea
                        rows="4"
                        value={about}
                        onChange={(e) =>
                            setAbout(e.target.value)
                        }
                    />

                </div>

                <button
                    className="save-profile-btn"
                    onClick={handleSave}
                >
                    Save Changes
                </button>

            </div>

        </div>
    );
}

export default ProfileModal;