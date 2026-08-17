import React, {
  useEffect,
  useState,
  useContext
} from "react";

import {
  useNavigate
} from "react-router-dom";

import "./Dashboard.css";

import {
  requests,
  imageBaseUrl
} from "../../api/tmdb";

import Footer from "../../components/Footer/Footer";

import {
  AuthContext
} from "../../context/AuthContext";


const Dashboard = () => {

  const navigate = useNavigate();

  const {
    user,
    loading
  } = useContext(AuthContext);


  const [movies, setMovies] = useState([]);


  // =========================================
  // FETCH TRENDING MOVIES
  // =========================================

  useEffect(() => {

    const fetchTrending = async () => {

      try {

        const response = await fetch(
          requests.fetchTrending
        );


        if (!response.ok) {

          throw new Error(
            `HTTP Error: ${response.status}`
          );

        }


        const data =
          await response.json();


        setMovies(
          data.results || []
        );

      } catch (error) {

        console.error(
          "Dashboard API Error:",
          error
        );

      }

    };


    fetchTrending();

  }, []);


  // =========================================
  // IF ALREADY LOGGED IN
  // GO DIRECTLY TO HOME
  // =========================================

  useEffect(() => {

    if (!loading && user) {

      navigate(
        "/home",
        {
          replace: true
        }
      );

    }

  }, [
    user,
    loading,
    navigate
  ]);


  // =========================================
  // GET STARTED
  // =========================================

  const handleGetStarted = () => {

    if (user) {

      navigate("/home");

    } else {

      navigate("/signup");

    }

  };


  return (

    <div className="landing-page">


      {/* =====================================
          HEADER
      ====================================== */}

      <header className="landing-header">


        {/* LOGO */}

        <img
          src="/assets/logo.png"
          alt="Netflix"
          className="landing-logo"
        />


        {/* RIGHT SIDE */}

        <div className="landing-header-right">


          {/* LANGUAGE */}

          <button
            className="language-button"
          >

            <span className="language-icon">
              文A
            </span>

            <span>
              English
            </span>

            <span className="language-arrow">
              ▼
            </span>

          </button>


          {/* SIGN IN */}

          <button
            className="landing-signin"
            onClick={() =>
              navigate("/login")
            }
          >
            Sign In
          </button>


        </div>

      </header>


      {/* =====================================
          HERO
      ====================================== */}

      <section className="landing-hero">


        {/* BACKGROUND */}

        <div
          className="landing-backdrop"
          style={{
            backgroundImage:
              "url('/assets/landing.png')"
          }}
        />


        {/* OVERLAY */}

        <div className="landing-overlay" />


        {/* HERO CONTENT */}

        <div className="landing-hero-content">


          <h1>
            Unlimited movies,
            shows, and more
          </h1>


          <p className="landing-price">
            Starts at ₹149.
            Cancel at any time.
          </p>


          <p className="landing-ready">
            Ready to watch? Enter your
            email to create or restart
            your membership.
          </p>


          {/* EMAIL */}

          <div className="landing-email">


            <input
              type="email"
              placeholder="Email address"
            />


            <button
              onClick={
                handleGetStarted
              }
            >

              Get Started

              <span>
                ›
              </span>

            </button>


          </div>


        </div>

      </section>


      {/* =====================================
          TRENDING
      ====================================== */}

      <section className="landing-section">


        <h2>
          Trending Now
        </h2>


        <div className="landing-trending">


          {movies
            .filter(
              movie =>
                movie.poster_path
            )
            .slice(0, 10)
            .map(
              (movie, index) => (

                <div
                  className="trending-card"
                  key={movie.id}
                  onClick={() =>
                    handleGetStarted()
                  }
                >


                  <span className="rank">
                    {index + 1}
                  </span>


                  <img
                    src={
                      `${imageBaseUrl}${movie.poster_path}`
                    }
                    alt={
                      movie.title ||
                      movie.name
                    }
                  />


                </div>

              )
            )}


        </div>

      </section>


      {/* =====================================
          REASONS
      ====================================== */}

      <section
        className="
          landing-section
          reasons-section
        "
      >


        <h2>
          More reasons to join
        </h2>


        <div className="reasons-grid">


          <div className="reason-card">

            <h3>
              Enjoy on your TV
            </h3>

            <p>
              Watch on smart TVs,
              PlayStation, Xbox,
              Chromecast, Apple TV,
              Blu-ray players and more.
            </p>

            <div className="reason-icon">
              📺
            </div>

          </div>


          <div className="reason-card">

            <h3>
              Download your shows
              to watch offline
            </h3>

            <p>
              Save your favourites
              easily and always have
              something to watch.
            </p>

            <div className="reason-icon">
              ⬇
            </div>

          </div>


          <div className="reason-card">

            <h3>
              Watch everywhere
            </h3>

            <p>
              Stream unlimited movies
              and TV shows on your
              phone, tablet, laptop
              and TV.
            </p>

            <div className="reason-icon">
              🔭
            </div>

          </div>


          <div className="reason-card">

            <h3>
              Create profiles for kids
            </h3>

            <p>
              Send kids on adventures
              with their favourite
              characters in a space
              made just for them.
            </p>

            <div className="reason-icon">
              👨‍👩‍👧
            </div>

          </div>


        </div>

      </section>


      {/* =====================================
          FAQ
      ====================================== */}

      <section
        className="
          landing-section
          faq-section
        "
      >


        <h2>
          Frequently Asked Questions
        </h2>


        <div className="faq-list">


          <details>

            <summary>

              What is Netflix?

              <span>
                +
              </span>

            </summary>


            <p>
              Netflix is a streaming service
              that offers a wide variety of
              award-winning TV shows, movies,
              anime, documentaries and more.
            </p>

          </details>


          <details>

            <summary>

              How much does Netflix cost?

              <span>
                +
              </span>

            </summary>


            <p>
              Netflix plans in India currently
              range from ₹149 to ₹649 per month.
            </p>

          </details>


          <details>

            <summary>

              Where can I watch?

              <span>
                +
              </span>

            </summary>


            <p>
              Watch anywhere, anytime on your
              phone, tablet, laptop, smart TV
              and other supported devices.
            </p>

          </details>


          <details>

            <summary>

              How do I cancel?

              <span>
                +
              </span>

            </summary>


            <p>
              You can cancel your membership
              online whenever you want.
            </p>

          </details>


          <details>

            <summary>

              What can I watch on Netflix?

              <span>
                +
              </span>

            </summary>


            <p>
              Netflix has movies, TV shows,
              documentaries, anime and Netflix
              Originals across many genres.
            </p>

          </details>


          <details>

            <summary>

              Is Netflix good for kids?

              <span>
                +
              </span>

            </summary>


            <p>
              Netflix includes a dedicated
              kids experience with parental
              controls.
            </p>

          </details>


        </div>

      </section>


      {/* =====================================
          BOTTOM CTA
      ====================================== */}

      <section className="landing-bottom-cta">


        <p>
          Ready to watch? Enter your email
          to create or restart your membership.
        </p>


        <div className="landing-email">


          <input
            type="email"
            placeholder="Email address"
          />


          <button
            onClick={
              handleGetStarted
            }
          >

            Get Started

            <span>
              ›
            </span>

          </button>


        </div>

      </section>


      {/* =====================================
          FOOTER
      ====================================== */}

      <Footer />


    </div>

  );

};


export default Dashboard;