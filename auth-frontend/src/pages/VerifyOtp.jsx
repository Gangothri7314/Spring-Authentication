import { useState } from "react";
import api from "../service/api";
import { useNavigate } from "react-router-dom";
import "../Styles/Auth.css";

export default function VerifyOtp() {

  const [otp, setOtp] = useState("");
  const navigate = useNavigate();
  const email = localStorage.getItem("resetEmail");

  const handleVerify = async () => {
    const res = await api.post(`/verify-otp?email=${email}&otp=${otp}`);
    alert(res.data);

    if (res.data === "OTP Verified") {
      navigate("/reset-password");
    }
  };

  return (
    <>
      <h2>Verify OTP</h2>

      <input placeholder="Enter OTP"
        onChange={e => setOtp(e.target.value)} />

      <button onClick={handleVerify}>Verify</button>
    </>
  );
}
