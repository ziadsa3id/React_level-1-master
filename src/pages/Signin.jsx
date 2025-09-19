import React from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Helmet } from "react-helmet-async";
import "../comp/Theme.css";
import { Link } from "react-router-dom";
import {
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
} from "firebase/auth";
import { auth } from "../firebase/config";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Signin.css";
import "../index.css";
const Signin = () => {
  const navigate = useNavigate();

  const [email, setemail] = useState("");
  const [resetPass, setresetPass] = useState("");

  const [password, setpassword] = useState("");
  const [Erorr, setErorr] = useState(false);
  const [FireErorr, setFireErorr] = useState("");
  const [showSendEmail, setshowSendEmail] = useState(false);
  function remove() {
    var forgetPass = document.getElementById("forgetPass");
    forgetPass.classList.toggle("hide-forgetPassword");
  }

  // function showInfo(eo) {
  //   eo.preventDefault();
  //   var info = document.getElementById("info");
  //   info.classList.toggle("active-info");
  // }

  return (
    <>
      <Helmet>
        <title>Signin page</title>
        <meta name="description" content="Signin PAGE" />
      </Helmet>
      <Header></Header>
      <main>
        <form id="forgetPass" className="forgetPassword hide-forgetPassword">
          <i onClick={remove} className="fa fa-times" aria-hidden="true"></i>

          <input
            placeholder="Email :"
            required
            type="email"
            onChange={(eo) => {
              setresetPass(eo.target.value);
            }}
          />
          <button
            onClick={function (eo) {
              eo.preventDefault();

              sendPasswordResetEmail(auth, resetPass)
                .then(() => {
                  // Password reset email sent!
                  setshowSendEmail(true)
                  // ..
                  console.log("pass reset email sent");
                })
                .catch((error) => {
                  const errorCode = error.code;
                  const errorMessage = error.message;
                  console.log(errorCode);

                  // ..
                });
            }}
          >
            Reset Email
          </button>
          {showSendEmail && (
            <p id="info" className="check-Email">
              Please check your Email to Reset your password
            </p>
          )}
        </form>
        <form>
          <h4>please Sign-in 🧡 </h4>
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
              setpassword(eo.target.value);
            }}
            placeholder="Password :"
            required
            type="password"
          />
          <button
            onClick={(eo) => {
              eo.preventDefault();
              signInWithEmailAndPassword(auth, email, password)
                .then((userCredential) => {
                  // Signed in
                  const user = userCredential.user;
                  console.log(user);
                  navigate("/");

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
                    default:
                      setFireErorr(errorCode);
                      break;
                  }
                });
            }}
          >
            Sign-in
          </button>
          {Erorr && <p style={{ color: "red" }}>{FireErorr}</p>}
          <p onClick={remove} id="btn-forget" className="btn-forget">
            Forget Password
          </p>
          <p>
            don't have account <Link to="/Signup">Sign-up</Link>
          </p>
        </form>
      </main>
      <Footer></Footer>
    </>
  );
};

export default Signin;
