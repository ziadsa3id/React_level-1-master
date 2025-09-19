import Header from "../comp/Header";
import Footer from "../comp/Footer";
import { Helmet } from "react-helmet-async";
import "../comp/Theme.css";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { Link } from "react-router-dom";
import { sendEmailVerification } from "firebase/auth";
import Loading from "../comp/Loading";

const Home = () => {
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
          <Loading/>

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
            <title>Home page</title>
            <meta name="description" content="HOME PAGE" />
          </Helmet>
          <Header />
          {user && (
            <main>
              Welcome {user.displayName} <span>🧡</span>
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
  if (!user) {
    return (
      <>
        <Header />
        <main>
          <p className="pls">
            please{" "}
            <Link
              style={{ color: "cadetblue", textDecoration: "underline" }}
              to="/Signin"
            >
              Sign-in
            </Link>{" "}
            to continue
          </p>
        </main>
        <Footer />
      </>
    );
  }
};

export default Home;
