import React, { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import logo from "../../assets/logo.png";
import "./Signup.css";
import { auth } from "../../Firebase/Firebase";
import { signOut } from "firebase/auth"
const Signup = () => {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);


  const handleSignup = async (e) => {

    e.preventDefault();

    setError("");

    const trimmedEmail = email.trim();


    if (!trimmedEmail) {
      setError("Please enter your email.");
      return;
    }


    if (!password) {
      setError("Please enter your password.");
      return;
    }


    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

try {

  setLoading(true);

  await createUserWithEmailAndPassword(
    auth,
    trimmedEmail,
    password
  );

  // After successful signup → Home
  navigate("/home", {
    replace: true
  });

} catch (error) {

      console.error(error);

      if (error.code === "auth/email-already-in-use") {

        setError("This email is already registered.");

      } else if (error.code === "auth/invalid-email") {

        setError("Please enter a valid email address.");

      } else if (error.code === "auth/weak-password") {

        setError("Password must be at least 6 characters.");

      } else {

        setError("Something went wrong. Please try again.");

      }

    } finally {

      setLoading(false);

    }

  };


  return (

    <div className="signup-page">

      <div className="signup-header">

        <img
  src={logo}
  alt="Netflix"
  className="signup-logo"
/>
      </div>


      <div className="signup-container">

        <form
          className="signup-box"
          onSubmit={handleSignup}
        >

          <h1>Sign Up</h1>

          <p className="signup-subtitle">
            Create your Netflix account.
          </p>


          <input
            type="email"
            placeholder="Email"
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
            <p className="signup-error">
              {error}
            </p>
          )}


          <button
            type="submit"
            className="signup-button"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>


          <p className="already-account">

            Already have an account?

            <button
              type="button"
              onClick={() => navigate("/login")}
            >
              Sign in now.
            </button>

          </p>


          <p className="recaptcha-text">
            This page is protected by Google reCAPTCHA
            to ensure you're not a bot.
          </p>

        </form>

      </div>

    </div>

  );

};

export default Signup;