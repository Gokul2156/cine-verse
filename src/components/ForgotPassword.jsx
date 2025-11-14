import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styles from './Signup.module.css';
import emailjs from '@emailjs/browser';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState('');
  const [enteredOtp, setEnteredOtp] = useState('');
  const [verified, setVerified] = useState(false);
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [otpSent, setOtpSent] = useState(false);

  const navigate = useNavigate();

  const SERVICE_ID = 'service_um5pg0m';
  const TEMPLATE_ID = 'template_9ix1nom';
  const PUBLIC_KEY = 'd-e2ckBAeuBPCjj3T';

  // 1️⃣ Send OTP
  const sendOtp = (e) => {
    e.preventDefault();

    const database = JSON.parse(localStorage.getItem('localDb')) || [];
    const userExists = database.some((user) => user.email === email);

    if (!userExists) {
      alert('Email not found in records!');
      return;
    }

    const generatedOtp = Math.floor(100000 + Math.random() * 900000).toString();
    setOtp(generatedOtp);

    const templateParams = {
      email: email,      // Must match {{email}} in your template
      passcode: generatedOtp, // If your template uses {{passcode}}, otherwise remove
    };

    emailjs
      .send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY)
      .then(() => {
        alert('OTP sent successfully to your email!');
        setOtpSent(true);
      })
      .catch((err) => {
        console.error('EmailJS send error:', err);
        alert('Error sending OTP. Please check your EmailJS setup.');
      });
  };

  // 2️⃣ Verify OTP
  const verifyOtp = (e) => {
    e.preventDefault();
    if (enteredOtp === otp) {
      setVerified(true);
      alert('OTP verified! You can now reset your password.');
    } else {
      alert('Incorrect OTP! Please try again.');
    }
  };

  // 3️⃣ Reset Password
  const resetPassword = (e) => {
    e.preventDefault();
    if (newPassword !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const database = JSON.parse(localStorage.getItem('localDb')) || [];
    const userIndex = database.findIndex((user) => user.email === email);

    if (userIndex === -1) {
      alert('Email not found!');
      return;
    }

    database[userIndex].password = newPassword;
    localStorage.setItem('localDb', JSON.stringify(database));

    alert('Password updated successfully!');
    navigate('/login');
  };

  return (
    <div className={styles.container}>
      <div className={styles.box}>
        <h3 className={styles.title}>Forgot Password</h3>

        {/* 1️⃣ Enter Email & Send OTP */}
        {!otpSent && (
          <form onSubmit={sendOtp}>
            <div className={styles.inputGroup}>
              <i className={`bi bi-envelope-at ${styles.icon}`}></i>
              <input
                type="email"
                className={`form-control ${styles.input}`}
                placeholder="Enter your registered email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-danger">
              Send OTP
            </button>
          </form>
        )}

        {/* 2️⃣ Enter OTP */}
        {otpSent && !verified && (
          <form onSubmit={verifyOtp}>
            <div className={styles.inputGroup}>
              <i className={`bi bi-key ${styles.icon}`}></i>
              <input
                type="text"
                className={`form-control ${styles.input}`}
                placeholder="Enter the OTP"
                value={enteredOtp}
                onChange={(e) => setEnteredOtp(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-danger">
              Verify OTP
            </button>
          </form>
        )}

        {/* 3️⃣ Reset Password */}
        {verified && (
          <form onSubmit={resetPassword}>
            <div className={styles.inputGroup}>
              <i className={`bi bi-shield-lock ${styles.icon}`}></i>
              <input
                type="password"
                className={`form-control ${styles.input}`}
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
              />
            </div>
            <div className={styles.inputGroup}>
              <i className={`bi bi-shield-check ${styles.icon}`}></i>
              <input
                type="password"
                className={`form-control ${styles.input}`}
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>
            <button type="submit" className="btn btn-danger">
              Reset Password
            </button>
          </form>
        )}

        <br />
        <p
          style={{ color: 'white', cursor: 'pointer' }}
          onClick={() => navigate('/login')}
        >
          Back to Login
        </p>
      </div>
    </div>
  );
};

export default ForgotPassword;
