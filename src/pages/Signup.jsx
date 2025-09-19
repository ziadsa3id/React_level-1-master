import React, { useEffect, useState } from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Helmet } from "react-helmet-async";
import "../comp/Theme.css";
import { Link } from "react-router-dom";
import { auth } from "../firebase/config";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  sendEmailVerification,
} from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useAuthState } from "react-firebase-hooks/auth";

const Signup = () => {
  const navigate = useNavigate();
  const [displayName, setdisplayName] = useState("");
  const [phone, setphoneNumber] = useState("");
  const [email, setemail] = useState("");
  const [password, setpassword] = useState("");
  const [Erorr, setErorr] = useState(false);
  const [FireErorr, setFireErorr] = useState("");
  const [user, loading, error] = useAuthState(auth);
  // sign in with verified

  useEffect(() => { 
    if (user) {
      if (user.emailVerified) {
        navigate("/")
      }
    }
     })
  /*
              ======================
              Loading
              ======================
  */
  if (loading) {
    return(
    <>
      <Header />
      <main>Loading ...............</main>
      <Footer />
    </>
    )
  }
  // sign in with not verified
  if (user) {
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
            <p> welcom {user.displayName} We send you an email to verify your Account</p>
            <button className="delete">Send again</button>
          </main>
          <Footer />
        </div>
      );
    }
  }


  // not sign in

  if (!user) {
    return (
      <>
        <Helmet>
          <title>Sign-up page</title>
          <meta name="description" content="Sign-up PAGE" />
        </Helmet>
        <Header></Header>
        <main>
          <form>
            <h4>
              create a new account <span>🧡</span>{" "}
            </h4>
            <input
              onChange={(eo) => {
                setdisplayName(eo.target.value);
              }}
              id="signUpEmail"
              placeholder="Username :  :"
              required
              type="text"
            />
            <input
              onChange={(eo) => {
                setemail(eo.target.value);
              }}
              placeholder="Email :"
              required
              type="email"
            />
            <input
              onChange={(eo) => {
                setphoneNumber(eo.target.value);
              }}
              placeholder="phoneNumber:"
              required
              type="text"
            />
            <input
              onChange={(eo) => {
                setpassword(eo.target.value);
              }}
              id="signUpPassword"
              placeholder="Password :"
              required
              type="password"
            />
            <button
              onClick={(eo) => {
                eo.preventDefault();
                createUserWithEmailAndPassword(auth, email, password)
                  .then((userCredential) => {
                    // Signed up
                    const user = userCredential.user;
                    console.log(user);
                    
                    sendEmailVerification(auth.currentUser).then(() => {
                      // Email verification sent!
                      // ...
                      console.log("Email verification sent!");
                      
                    });
                    updateProfile(auth.currentUser, {
                      displayName: displayName,
                      phoneNumber: phone,
                    })
                      .then(() => {
                        // Profile updated!
                        navigate("/");
                        // ...
                      })
                      .catch((error) => {
                        // An error occurred
                        // ...
                      });

                    // ...
                  })
                  .catch((error) => {
                    const errorCode = error.code;
                    const errorMessage = error.message;
                    console.log(errorMessage);
                    setErorr(true);

                    switch (errorCode) {
                      case "auth/invalid-email":
                        setFireErorr("Wrong Email");
                        break;

                      case "auth/missing-password":
                        setFireErorr("Wrong Password");

                        break;

                      case "auth/invalid-credential":
                        setFireErorr("chack Email or Password");

                        break;
                      case "auth/weak-password":
                        setFireErorr("Weak Password");

                        break;
                      default:
                        setFireErorr(errorCode);
                        break;
                    }

                    // ..
                  });
              }}
              id="signUpButton"
            >
              Sign-Up
            </button>
            {Erorr && <p style={{ color: "red" }}>{FireErorr}</p>}

            <p>
              Already have account <Link to="/Signin">Sign-In</Link>
            </p>
          </form>
        </main>
        <Footer></Footer>
      </>
    );
  }
};

export default Signup;
