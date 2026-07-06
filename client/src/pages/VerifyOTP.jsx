import { useEffect, useState } from "react";
import { verifyOTP, resendOTP } from "../Services/authServices";
import { useLocation, useNavigate } from "react-router-dom";
import "./VerifyOTP.css";

function VerifyOTP() {
  const [otp, setOtp] = useState("");
  const [timer, setTimer] = useState(30);
  const [canResend, setCanResend] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);

      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  if (!email) {
    return (
      <div className="verify-container">
        <div className="verify-card">
          <h2>No Email Found</h2>

          <p>Please register first.</p>

          <button
            className="verify-btn"
            onClick={() => navigate("/signup")}
          >
            Go to Signup
          </button>
        </div>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (otp.length !== 6) {
      alert("Please enter a valid 6-digit OTP");
      return;
    }

    try {
      const response = await verifyOTP(email, otp);

      alert(response.message);

      navigate("/login");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "OTP Verification Failed"
      );
    }
  };

  const handleResendOTP = async () => {
    try {
      const response = await resendOTP(email);

      alert(response.message);

      setTimer(30);
      setCanResend(false);
      setOtp("");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to resend OTP"
      );
    }
  };

  return (
    <div className="verify-container">
      <div className="verify-card">

        <div className="verify-icon">
          📩
        </div>

        <h2>Email Verification</h2>

        <p className="subtitle">
          Enter the 6-digit verification code sent to
        </p>

        <p className="email">{email}</p>

        <form onSubmit={handleSubmit}>

          <input
            className="otp-input"
            type="text"
            inputMode="numeric"
            maxLength={6}
            placeholder="Enter OTP"
            value={otp}
            onChange={(e) =>
              setOtp(e.target.value.replace(/\D/g, ""))
            }
          />

          <button
            className="verify-btn"
            type="submit"
          >
            Verify OTP
          </button>

        </form>

        <div className="timer-section">

          {canResend ? (
            <button
              className="resend-btn"
              onClick={handleResendOTP}
              type="button"
            >
              Resend OTP
            </button>
          ) : (
            <p>
              Resend OTP in{" "}
              <span>{timer}s</span>
            </p>
          )}

        </div>

        <div className="security-note">
          Your OTP is valid for 5 minutes and can only be used once.
        </div>

      </div>
    </div>
  );
}

export default VerifyOTP;