import React from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
function Loading() {
  return (
    <>
      <Header></Header>
      <main>
        <div className="loading"></div>
      </main>
      <Footer></Footer>
    </>
  );
}

export default Loading;
