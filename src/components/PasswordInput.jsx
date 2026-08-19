import React, { useState } from "react";

function PasswordInput() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const getStrength = () => {
    if (password.length === 0) return 0;
    if (password.length < 5) return 1;
    if (password.length < 8) return 2;
    if (
      password.length >= 8 &&
      /[A-Z]/.test(password) &&
      /[0-9]/.test(password)
    ) {
      return 4;
    }
    return 3;
  };

  const strength = getStrength();

  const strengthText = [
    "",
    "Very weak",
    "Getting stronger",
    "Good password",
    "Strong password",
  ];

  return (
    <div className="page">

      {/* Background Decorations */}
      <div className="shape shape1"></div>
      <div className="shape shape2"></div>

      {/* Main Security Card */}
      <div className="vault">

        {/* Shield */}
        <div className="shield">
          
        </div>

        <div className="heading">
          <p>PRIVATE SPACE</p>
          <h1>Password Vault</h1>
          <span>
            Keep your account protected
          </span>
        </div>

        {/* Password Area */}
        <div className="passwordBox">

          <div className="inputHeader">
            <label>YOUR PASSWORD</label>

            <span>
              {showPassword ? "VISIBLE" : "HIDDEN"}
            </span>
          </div>

          <div className="inputArea">

            <span className="lock">
              
            </span>

            <input
              type={
                showPassword
                  ? "text"
                  : "password"
              }
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              placeholder="Enter your password"
            />

            <button
              className="eyeButton"
              onClick={() =>
                setShowPassword(!showPassword)
              }
            >
              {showPassword }
            </button>

          </div>

          {/* Strength Meter */}
          <div className="strength">

            <div className="bars">

              {[1, 2, 3, 4].map((bar) => (
                <div
                  key={bar}
                  className={
                    bar <= strength
                      ? "bar filled"
                      : "bar"
                  }
                ></div>
              ))}

            </div>

            <div className="strengthInfo">
              <span>Password strength</span>

              <strong>
                {strengthText[strength] || "Waiting..."}
              </strong>
            </div>

          </div>

        </div>

        {/* Requirements */}
        <div className="requirements">

          <div className={password.length >= 8 ? "done" : ""}>
            <span>
              {password.length >= 8 ? "✓" : "○"}
            </span>
            8+ characters
          </div>

          <div className={/[A-Z]/.test(password) ? "done" : ""}>
            <span>
              {/[A-Z]/.test(password) ? "✓" : "○"}
            </span>
            Uppercase letter
          </div>

          <div className={/[0-9]/.test(password) ? "done" : ""}>
            <span>
              {/[0-9]/.test(password) ? "✓" : "○"}
            </span>
            Number
          </div>

        </div>

        {/* Security Status */}
        <div className="security">

          <div className="statusIcon">
            {password ? "✓" : "🔐"}
          </div>

          <div>
            <strong>
              {password
                ? "Security check active"
                : "Your password is private"}
            </strong>

            <p>
              {password
                ? "Keep improving your password strength."
                : "Your password stays on this page."}
            </p>
          </div>

        </div>

      </div>

      <style>{`

        * {
          box-sizing: border-box;
        }

        body {
          margin: 0;
          font-family: Arial, sans-serif;
        }

        /* PAGE */

        .page {
          min-height: 100vh;

          display: flex;
          align-items: center;
          justify-content: center;

          position: relative;
          overflow: hidden;

          background:
            linear-gradient(
              135deg,
              #f8fbff,
              #ffffff,
              #f6fbf9
            );
        }

        /* BACKGROUND SHAPES */

        .shape {
          position: absolute;

          border-radius: 50%;

          filter: blur(2px);

          animation: float 7s infinite ease-in-out;
        }

        .shape1 {
          width: 240px;
          height: 240px;

          background: #e3f1ff;

          left: -80px;
          top: -70px;
        }

        .shape2 {
          width: 200px;
          height: 200px;

          background: #e5f8ef;

          right: -60px;
          bottom: -60px;

          animation-delay: 1s;
        }

        @keyframes float {

          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-20px);
          }

        }

        /* VAULT */

        .vault {
          width: 410px;

          padding: 32px;

          position: relative;
          z-index: 5;

          background: rgba(255,255,255,.94);

          border: 1px solid #e7edf2;

          border-radius: 28px;

          box-shadow:
            0 25px 60px rgba(70,100,120,.13);

          animation: appear .8s ease;
        }

        @keyframes appear {

          from {
            opacity: 0;
            transform: translateY(30px) scale(.95);
          }

          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }

        }

        /* SHIELD */

        .shield {
          width: 62px;
          height: 62px;

          margin: auto;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 20px;

          background:
            linear-gradient(
              135deg,
              #e5f3ff,
              #eefaf5
            );

          font-size: 29px;

          box-shadow:
            0 10px 25px rgba(80,130,160,.12);

          animation: shield 2s infinite ease-in-out;
        }

        @keyframes shield {

          0%, 100% {
            transform: translateY(0);
          }

          50% {
            transform: translateY(-5px);
          }

        }

        /* HEADING */

        .heading {
          text-align: center;

          margin: 18px 0 25px;
        }

        .heading p {
          margin: 0;

          color: #7db29a;

          font-size: 7px;

          font-weight: bold;

          letter-spacing: 3px;
        }

        .heading h1 {
          margin: 7px 0;

          color: #27394a;

          font-size: 27px;
        }

        .heading span {
          color: #99a5af;

          font-size: 10px;
        }

        /* PASSWORD BOX */

        .passwordBox {
          padding: 17px;

          border-radius: 18px;

          background: #f9fbfd;

          border: 1px solid #e9eef2;
        }

        .inputHeader {
          display: flex;

          justify-content: space-between;

          margin-bottom: 9px;
        }

        .inputHeader label {
          color: #9ba6b0;

          font-size: 7px;

          letter-spacing: 1px;
        }

        .inputHeader span {
          color: #72b494;

          font-size: 7px;

          font-weight: bold;
        }

        /* INPUT */

        .inputArea {
          display: flex;

          align-items: center;

          height: 47px;

          padding: 0 10px;

          background: white;

          border: 1px solid #e2e9ee;

          border-radius: 11px;

          transition: .3s;
        }

        .inputArea:focus-within {
          border-color: #91c9ae;

          box-shadow:
            0 0 0 3px #eaf8f1;
        }

        .lock {
          font-size: 15px;

          margin-right: 8px;
        }

        .inputArea input {
          flex: 1;

          min-width: 0;

          border: none;

          outline: none;

          font-size: 12px;

          color: #34495a;

          background: transparent;
        }

        .inputArea input::placeholder {
          color: #b5bec6;
        }

        /* EYE */

        .eyeButton {
          width: 25px;
          height: 25px;

          border: none;

          border-radius: 8px;

          background: #4ce3a2;

          cursor: pointer;

          transition: .2s;
        }

        .eyeButton:hover {
          background: #19e187;

          transform: scale(1.08);
        }

        /* STRENGTH */

        .strength {
          margin-top: 15px;
        }

        .bars {
          display: flex;

          gap: 5px;
        }

        .bar {
          height: 4px;

          flex: 1;

          border-radius: 5px;

          background: #e3e8ec;

          transition: .3s;
        }

        .bar.filled {
          background: #70bd95;

          box-shadow:
            0 0 6px rgba(100,190,140,.3);
        }

        .strengthInfo {
          display: flex;

          justify-content: space-between;

          margin-top: 7px;

          font-size: 8px;
        }

        .strengthInfo span {
          color: #a0abb4;
        }

        .strengthInfo strong {
          color: #67a885;
        }

        /* REQUIREMENTS */

        .requirements {
          display: grid;

          grid-template-columns:
            1fr 1fr 1fr;

          gap: 6px;

          margin-top: 18px;
        }

        .requirements div {
          padding: 9px 5px;

          text-align: center;

          background: #fafcfd;

          border: 1px solid #edf1f4;

          border-radius: 9px;

          color: #a2acb5;

          font-size: 7px;

          transition: .3s;
        }

        .requirements span {
          display: block;

          margin-bottom: 3px;

          font-size: 12px;
        }

        .requirements .done {
          color: #63ae86;

          background: #f0fbf5;

          border-color: #d9f0e2;
        }

        /* SECURITY */

        .security {
          display: flex;

          align-items: center;

          gap: 12px;

          margin-top: 18px;

          padding: 13px;

          border-radius: 13px;

          background: #f3faf7;

          border: 1px solid #e1f2e9;
        }

        .statusIcon {
          width: 35px;
          height: 35px;

          flex-shrink: 0;

          display: flex;
          align-items: center;
          justify-content: center;

          border-radius: 10px;

          background: white;

          color: #61ae83;

          font-size: 15px;
        }

        .security strong {
          display: block;

          color: #4e6d5c;

          font-size: 9px;
        }

        .security p {
          margin: 4px 0 0;

          color: #9aaa9f;

          font-size: 7px;
        }

        /* MOBILE */

        @media (max-width: 500px) {

          .vault {
            width: 90%;

            padding: 25px;
          }

          .requirements {
            grid-template-columns: 1fr;
          }

        }

      `}</style>

    </div>
  );
}

export default PasswordInput;