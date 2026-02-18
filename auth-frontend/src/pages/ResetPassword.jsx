import { useState } from "react";
import api from "../service/api";
import { useNavigate } from "react-router-dom";
import "../Styles/Auth.css";

export default function ResetPassword() {

  const [newPassword, setNewPassword] = useState("");
  const email = localStorage.getItem("resetEmail");
  const navigate = useNavigate();

  const handleReset = async () => {
    const res = await api.post(`/reset-password?email=${email}&newPassword=${newPassword}`);
    alert(res.data);
    navigate("/login");
  };

  return (
    <>
      <h2>Reset Password</h2>

      <input type="password"
        placeholder="New Password"
        onChange={e => setNewPassword(e.target.value)} />

      <button onClick={handleReset}>Reset</button>
    </>
  );
}

