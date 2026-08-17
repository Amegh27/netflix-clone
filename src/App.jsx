import { BrowserRouter, Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard/Dashboard";
import Login from "./pages/Login/Login";
import Signup from "./pages/Signup/Signup";
import Home from "./pages/Home/Home";
import Watchlist from "./pages/Watchlist/Watchlist";
import PublicRoutes from "./components/PublicRoutes/PublicRoutes";
import ProtectedRoutes from "./components/ProtectedRoutes/ProtectedRoutes";


function App() {

  return (

    <BrowserRouter>

      <Routes>

        {/* ================================
            PUBLIC LANDING PAGE
        ================================= */}

        <Route
          path="/"
          element={
            <PublicRoutes>
              <Dashboard />
            </PublicRoutes>
          }
        />


        {/* ================================
            LOGIN
        ================================= */}

        <Route
          path="/login"
          element={
            <PublicRoutes>
              <Login />
            </PublicRoutes>
          }
        />


        {/* ================================
            SIGNUP
        ================================= */}

        <Route
          path="/signup"
          element={
            <PublicRoutes>
              <Signup />
            </PublicRoutes>
          }
        />


        {/* ================================
            PROTECTED HOME
        ================================= */}

        <Route
          path="/home"
          element={
            <ProtectedRoutes>
              <Home />
            </ProtectedRoutes>
          }
        />
        <Route
  path="/watchlist"
  element={
    <ProtectedRoutes>
      <Watchlist />
    </ProtectedRoutes>
  }
/>

      </Routes>

    </BrowserRouter>

  );

}


export default App;