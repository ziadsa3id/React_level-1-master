import React, { useReducer, useState } from "react";
import "./Theme.css";
import { Link, NavLink } from "react-router-dom";
import { useContext } from "react";
import ThemeContext from "./ThemeContext";
import { useAuthState } from "react-firebase-hooks/auth";
import { auth } from "../firebase/config";
import { signOut } from "firebase/auth";

// import "./Header.css"

const Header = () => {
  const [user, loading, error] = useAuthState(auth);
  const { theme, changeTheme } = useContext(ThemeContext);
  const [showMobile, setshowMobile] = useState();
// console.log(user);

  return (
    <>
      <header className="hide-when-mobile">
        <h1>
          <Link to="/">Courses 4 Arab</Link>
        </h1>

          <i
            onClick={() => {
              changeTheme(theme === "Light" ? "dark" : "Light");
            }}
            className="fa-solid fa-moon"
          ></i>

          <i
            onClick={() => {
              changeTheme(theme === "Light" ? "dark" : "Light");
            }}
            className="fa-solid fa-sun"
          ></i>
          <i onClick={() => {
            setshowMobile(document.getElementById("showMoblie").classList.toggle("active-mobile") )
           }} class="fa fa-chevron-circle-down" aria-hidden="true"></i>

        <ul id="showMoblie" className={`flex ${showMobile}`}>
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Categories">
              Categories
              </NavLink>
              <ul className="sub-ul">
                <li>
                  <a href="">Full Course</a>
                </li>
                <li>
                  <a href="">Crash Course</a>
                </li>
                <li>
                  <a href="">learn in 1h</a>
                </li>
              </ul>
            </li>
          )}
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/About">
              About
              </NavLink>
              <ul className="sub-ul">
                <li>
                  <a href="">Full Course</a>
                </li>
                <li>
                  <a href="">Crash Course</a>
                </li>
                <li>
                  <a href="">learn in 1h</a>
                </li>
              </ul>
            </li>
          )}
          {!user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Signin">
                Sign-in
              </NavLink>
            </li>
          )}
          {!user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Signup">
                Sign-up
              </NavLink>
            </li>
          )}
        
          {user && (
            <li className="main-list">
              <NavLink className="main-link" to="/Profile">
                Profile
              </NavLink>
              <ul className="sub-ul sub-of-js">
                <li>
                  <a href="">coming soon🔥</a>
                </li>
              </ul>
            </li>
          )}
            {user && (
            <li
              onClick={() => {
                signOut(auth)
                  .then(() => {
                    console.log("Sign-out successful.");
                  })
                  .catch((error) => {
                    // An error happened.
                  });
              }}
              className="main-list"
            >
              <NavLink className="main-link">Sign-out</NavLink>
            </li>
          )}
        </ul>
      </header>

      <header style={{ backgroundColor: "red" }} className="show-when-mobile">
        <h1>Courses 4 Arab</h1>
        <label className="absolute" htmlFor="burger">
          <i className="fas fa-bars" />
        </label>
        <input id="burger" type="checkbox" />
        <div className="show-on-click">
          <div className="main-div">
            <label htmlFor="html">
              HTML <i className="fas fa-plus" />
            </label>
            <input id="html" type="checkbox" />
            <ul className="sub-div">
              <li>
                <a href="">Full Course</a>
              </li>
              <li>
                <a href="">Crash Course</a>
              </li>
              <li>
                <a href="">learn in 1h</a>
              </li>
            </ul>
          </div>
          <div className="main-div">
            <label htmlFor="css">
              CSS <i className="fas fa-plus" />
            </label>
            <input id="css" type="checkbox" />
            <ul className="sub-div">
              <li>
                <a href="">Full Course</a>
              </li>
              <li>
                <a href="">CSS Examples</a>
              </li>
              <li>
                <label className="mini-projects" htmlFor="mini">
                  mini projects <i className="fas fa-plus" />
                </label>
                <input id="mini" type="checkbox" />
                <ul className="sub-sub-div">
                  <li>
                    <a href="">project 1</a>
                  </li>
                  <li>
                    <a href="">project 2</a>
                  </li>
                  <li>
                    <a href="">project 3</a>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
          <div className="main-div">
            <label htmlFor="js">
              JavaScript <i className="fas fa-plus" />
            </label>
            <input id="js" type="checkbox" />
            <ul className="sub-div">
              <li>
                <a href="">coming soon🔥</a>
              </li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
