import React, { useEffect } from "react";
import { auth } from "../firebase/config";
import { useAuthState } from "react-firebase-hooks/auth";
import Loading from "../comp/Loading";
import { sendEmailVerification } from "firebase/auth";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Helmet } from "react-helmet-async";
import Cards from "../comp/cards";
import { useState } from "react";
import Sidebar from "../comp/Sidebar";
function Categories() {
  const [products, setproducts] = useState([]);
  const [category, setCategory] = useState([]);
  const [productCategory, setproductCategory] = useState("");

  /* fetch api */

  useEffect(() => {
    fetch("https://dummyjson.com/products")
      .then((res) => res.json())
      .then(( {products} ) => {
        setproducts(products);
      });
  }, []);
  useEffect(() => {
    fetch("https://dummyjson.com/products/category-list")
      .then((res) => res.json())
      .then((data) => {
        setCategory(data);
      });
  }, []);
  useEffect(() => {
    fetch(`https://dummyjson.com/products/category/${productCategory}`)
      .then((res) => res.json())
      .then((data) => {
        // setproducts(data)
        // console.log(data);
        
      });
      

  }, [productCategory]);

  const [user, loading, error] = useAuthState(auth);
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
  /*
              ======================
              Loading
              ======================
  */
  if (loading) {
    return (
      <>
        <Loading />
      </>
    );
  }

  if (user) {
    /*
                          ======================
                          LogIn with Verifed
                          ======================
                        */
    if (user.emailVerified) {
      return (
        <>
          <Helmet>
            <title>Categories page</title>
            <meta name="description" content="Categories PAGE" />
          </Helmet>
          <Header />
          <div className="section">
            <Sidebar
              category={category}
              setproductCategory={setproductCategory}
            />
            <div className="sec">
              <Cards products={products}  />
            
            </div>
          </div>

          <Footer />
        </>
      );
    }
    /*
                          ======================
                          LogIn but Not Verifed
                          ======================
                        */
    if (!user.emailVerified) {
      return (
        <div>
          <Header />

          <main>
            <p>
              {" "}
              welcom {user.displayName} We send you an email to verify your
              Account
            </p>
            <button
              className="delete"
              onClick={() => {
                sendEmailVerification(auth.currentUser).then(() => {
                  // Email verification sent!
                  console.log("Email verification sent");

                  // ...
                });
              }}
            >
              Send again
            </button>
          </main>
          <Footer />
        </div>
      );
    }
  }

  return <div>categories</div>;
}

export default Categories;
