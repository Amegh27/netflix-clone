import React, { useContext, useEffect, useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";

import "./Login.css";

import { auth } from "../../Firebase/Firebase";
import { AuthContext } from "../../context/AuthContext";

const Login = () => {

  const navigate = useNavigate();

  const { user, loading } = useContext(AuthContext);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");


useEffect(() => {

  if (user) {

    navigate("/home", {
      replace: true
    });

  }

}, [user, navigate]);


  const handleLogin = async (e) => {

    e.preventDefault();

    setError("");


    if (!email.trim()) {

      setError("Please enter your email.");

      return;
    }


    if (!password) {

      setError("Please enter your password.");

      return;
    }


    try {

     await signInWithEmailAndPassword(
  auth,
  email.trim(),
  password
);

navigate("/home", {
  replace: true
});

    } catch (error) {

      console.error(error);


      if (
        error.code === "auth/invalid-credential" ||
        error.code === "auth/wrong-password"
      ) {

        setError("Invalid email or password.");

      } else if (
        error.code === "auth/user-not-found"
      ) {

        setError("No account found with this email.");

      } else if (
        error.code === "auth/invalid-email"
      ) {

        setError("Please enter a valid email address.");

      } else {

        setError(
          "Something went wrong. Please try again."
        );

      }

    }

  };


  return (

    <div className="login-page">

      <div className="login-overlay"></div>


      <div className="login-header">

        <img
          src="/logo.png"
          alt="Netflix"
          className="login-logo"
        />

      </div>


      <div className="login-container">

        <form
          className="login-box"
          onSubmit={handleLogin}
        >

          <h1>
            Sign In
          </h1>


          <input
            type="email"
            placeholder="Email or mobile number"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError("");
            }}
          />


          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              setError("");
            }}
          />


          {error && (

            <p className="login-error">
              {error}
            </p>

          )}


          <button
            type="submit"
            className="login-button"
          >
            Sign In
          </button>


          <div className="login-options">

            <label>

              <input
                type="checkbox"
              />

              <span>
                Remember me
              </span>

            </label>


            <span className="help-link">
              Need help?
            </span>

          </div>


          <div className="signup-text">

            <span>
              New to Netflix?
            </span>

            <button
              type="button"
              onClick={() => navigate("/signup")}
            >
              Sign up now.
            </button>

          </div>


          <p className="recaptcha-text">

            This page is protected by Google reCAPTCHA
            to ensure you're not a bot.

          </p>

        </form>

      </div>

    </div>

  );

};

export default Login;