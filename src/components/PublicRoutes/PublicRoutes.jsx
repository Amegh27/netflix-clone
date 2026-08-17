import React, { useContext } from "react";
import { Navigate } from "react-router-dom";

import { AuthContext } from "../../context/AuthContext";


const PublicRoutes = ({ children }) => {

  const { user, loading } = useContext(AuthContext);


  // Firebase is still checking authentication
  if (loading) {

    return null;

  }


  // Already logged in
  if (user) {

    return (
      <Navigate
        to="/home"
        replace
      />
    );

  }


  // Not logged in
  return children;

};


export default PublicRoutes;