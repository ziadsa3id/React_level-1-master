import React from "react";
import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Helmet } from "react-helmet-async";
import "../comp/Theme.css";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { deleteUser } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import Moment from "react-moment";
import Loading from "../comp/Loading";

const Profile = () => {
  const [user, loading, error] = useAuthState(auth);
  console.log(user);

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
  if (user) {
    /*
              ======================
              LogIn & Verifed
              ======================
            */
    if (user.emailVerified) {
      return (
        <>
          <Helmet>
            <title>Profile page</title>
            <meta name="description" content="Profile PAGE" />
          </Helmet>
          <Header></Header>
          {user && (
            <main>
              {" "}
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                }}
              >
                <h5> userName : {user.displayName}</h5>
                <h5> Email : {user.email}</h5>
                <h5>
                  {" "}
                  Account create :{" "}
                  <Moment fromNow>{user.metadata.creationTime}</Moment>
                </h5>
                <h5>
                  {" "}
                  last Sign In :{" "}
                  <Moment fromNow>{user.metadata.lastSignInTime}</Moment>
                </h5>
                <button
                  onClick={() => {
                    deleteUser(user)
                      .then(() => {
                        // User deleted.
                      })
                      .catch((error) => {
                        // An error ocurred
                        // ...
                      });
                  }}
                  className="delete"
                >
                  Delete Account
                </button>
              </div>
            </main>
          )}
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
      navigate("/");
    }
  }
};

export default Profile;
