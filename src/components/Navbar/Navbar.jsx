import React, { useContext, useEffect, useState } from "react";
import "./Navbar.css";

import logo from "../../assets/logo.png";
import search_icon from "../../assets/search_icon.svg";
import bell_icon from "../../assets/bell_icon.svg";
import profile_img from "../../assets/profile_img.png";
import caret_icon from "../../assets/caret_icon.svg";

import { signOut } from "firebase/auth";
import { auth } from "../../Firebase/Firebase";

import { AuthContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";


const Navbar = () => {

  const [scrolled, setScrolled] = useState(false);

  const { user } = useContext(AuthContext);

  const navigate = useNavigate();


  // =========================================
  // NAVBAR SCROLL EFFECT
  // =========================================

  useEffect(() => {

    const handleScroll = () => {

      setScrolled(
        window.scrollY > 50
      );

    };


    window.addEventListener(
      "scroll",
      handleScroll
    );


    return () => {

      window.removeEventListener(
        "scroll",
        handleScroll
      );

    };

  }, []);


  // =========================================
  // SIGN OUT
  // =========================================
const handleSignOut = async () => {

  try {

    await signOut(auth);

    navigate("/", {
      replace: true
    });

  } catch (error) {

    console.error(
      "Sign out error:",
      error
    );

  }

};


  // =========================================
  // NAVIGATION
  // =========================================

  const goHome = () => {

    navigate("/home");

  };


  const goMyList = () => {

    navigate("/watchlist");

  };


  return (

    <div
      className={`navbar ${
        scrolled
          ? "navbar-scrolled"
          : ""
      }`}
    >


      {/* =====================================
          LEFT SIDE
      ====================================== */}

      <div className="navbar-left">


        {/* LOGO */}

        <img
          src={logo}
          alt="Netflix"
          onClick={goHome}
          style={{
            cursor: "pointer"
          }}
        />


        {/* NAVIGATION */}

        <ul>


          <li
            onClick={goHome}
          >
            Home
          </li>


          <li>
            TV Shows
          </li>


          <li>
            Movies
          </li>


          <li>
            New & Popular
          </li>


          {/* MY LIST */}

          <li
            onClick={goMyList}
            style={{
              cursor: "pointer"
            }}
          >
            My List
          </li>


          <li>
            Browse by Language
          </li>


        </ul>

      </div>


      {/* =====================================
          RIGHT SIDE
      ====================================== */}

      <div className="navbar-right">


        {/* SEARCH */}

        <img
          src={search_icon}
          alt="Search"
          className="icons"
        />


        {/* CHILDREN */}

        <p>
          Children
        </p>


        {/* NOTIFICATIONS */}

        <img
          src={bell_icon}
          alt="Notifications"
          className="icons"
        />


        {/* ===================================
            PROFILE
        ==================================== */}

        <div className="profile-dropdown">


          <img
            src={profile_img}
            alt="Profile"
            className="profile"
          />


          <img
            src={caret_icon}
            alt=""
            className="caret"
          />


          {/* DROPDOWN */}

          <div className="dropdown">


            {user?.email && (

              <p className="user-email">
                {user.email}
              </p>

            )}


            <p
              onClick={handleSignOut}
              className="signout"
            >
              Sign Out of Netflix
            </p>


          </div>


        </div>


      </div>


    </div>

  );

};


export default Navbar;