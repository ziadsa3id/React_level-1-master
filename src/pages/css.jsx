import React from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import MainContent from "../comp/MainContent";
import { Helmet } from "react-helmet-async";
import "../comp/Theme.css";
const Css = () => {
  return (
    <>
      <Helmet>
        <title>Css page</title>
        <meta name="description" content="CSS PAGE" />
      </Helmet>
      <Header></Header>

      <MainContent pageName="CSS page" />

      <Footer></Footer>
    </>
  );
};

export default Css;
