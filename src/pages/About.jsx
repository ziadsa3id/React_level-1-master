import React, { useEffect } from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import Loading from "../comp/Loading";
import MainContent from "../comp/MainContent";
import { Helmet } from "react-helmet-async";
import "../comp/Theme.css";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";

const About = () => {
  const [user, loading, error] = useAuthState(auth);
  const navigate = useNavigate();
  useEffect(() => {
    if (!user && !loading) {
      navigate("/");
    }
  });
  /*
              ======================
              Loading
              ======================
            */
  if (loading) {
    return (
    <Loading/>
    );
  }
    /*
              ======================
              not LogIn
              ======================
            */
  if (!user) {
    navigate("/");
  }
    
  if (user) {
    if (user.emailVerified) {
      return (
        <>
          <Helmet>
            <title>About page</title>
            <meta name="description" content="About PAGE" />
          </Helmet>
          <Header></Header>
          <MainContent pageName="About page" />
          <Footer></Footer>
        </>
      );
    }
    /*
              ======================
              LogIn but Not Verifed
              ======================
            */
    if (!user.emailVerified) {
      navigate("/");
  
    }
  }
  /*
              ======================
              Error
              ======================
            */
  if (error) {
    return (
      <div>
        <p>Error: {error}</p>
      </div>
    );
  }

};

export default About;
