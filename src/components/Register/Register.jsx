// import {
//   createUserWithEmailAndPassword,
//   sendEmailVerification,
//   updateProfile,
// } from "firebase/auth";
import React, { useContext, useState } from "react";
// import { auth } from "../../firebase/firebase.init";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link } from "react-router";
import { AuthContext } from "../../contexts/AuthContext/AuthContext";

const Register = () => {
  const { createUser } = useContext(AuthContext);
  //   const [success, setSuccess] = useState(false);
  //   const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  //   const handleRegister = (e) => {
  //     e.preventDefault();
  //     const email = e.target.email.value;
  //     const password = e.target.password.value;
  //     const terms = e.target.terms.checked;
  //     const name = e.target.name.value;
  //     const photo = e.target.photo.value;
  //     console.log(terms, name, photo);
  //     const lengthPattern = /^.{6,}$/;
  //     if (!lengthPattern.test(password)) {
  //       setError("Password must be at least 6 characters long!");
  //       return;
  //     }
  //     if (!terms) {
  //       setError("Must accept terms and conditions");
  //       return;
  //     }
  //     setError("");
  //     setSuccess(false);
  //     createUserWithEmailAndPassword(auth, email, password)
  //       .then((result) => {
  //         console.log("After register", result.user);
  //         setSuccess(true);
  //         e.target.reset();
  //         const profile = {
  //           displayName: name,
  //           photoURL: photo,
  //         };
  //         updateProfile(result.user, profile).then().catch();
  //         sendEmailVerification(result.user).then(() => {
  //           alert("Please verify your email to login");
  //         });
  //       })
  //       .catch((error) => {
  //         console.log(error);
  //         setError(error.message);
  //       });
  //   };

  const handleRegister = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    createUser(email, password)
      .then((result) => {
        console.log(result.user);
      })
      .catch((error) => {
        console.log(error.message);
      });
  };
  const handleTogglePassword = (e) => {
    e.preventDefault();
    setShowPassword((prev) => !prev);
  };
  return (
    <div className="card bg-base-100 w-full max-w-sm shrink-0 shadow-2xl mx-auto my-20">
      <div className="card-body">
        <h1 className="text-3xl font-bold">Register now!</h1>
        {/* {success && (
          <p className="text-green-500">Account created successfully</p>
        )} */}
        {/* {error && <p className="text-red-500">{error}</p>} */}
        <form onSubmit={handleRegister}>
          <fieldset className="fieldset">
            {/* User name */}
            <label className="label">Name</label>
            <input
              type="text"
              name="name"
              className="input focus:border-transparent"
              placeholder="Name"
            />
            {/* user photo */}
            <label className="label">Photo URL</label>
            <input
              type="url"
              name="photo"
              className="input focus:border-transparent"
              placeholder="Photo URL"
            />
            {/* email */}
            <label className="label">Email</label>
            <input
              type="email"
              name="email"
              className="input focus:border-transparent"
              placeholder="Email"
            />
            <label className="label">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                className="input focus:border-transparent"
                placeholder="Password"
              />
              <button
                onClick={handleTogglePassword}
                className="btn btn-xs absolute top-2 right-5 z-1"
              >
                {showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>}
              </button>
            </div>
            <div className="mt-2">
              <label className="label">
                <input
                  type="checkbox"
                  name="terms"
                  className="checkbox checkbox-sm"
                />
                Accept our terms and conditions
              </label>
            </div>
            {/* <div>
                  <a className="link link-hover">Forgot password?</a>
                </div> */}
            <button className="btn btn-neutral mt-4">Register</button>
          </fieldset>
        </form>
        <p>
          Already Have an account? Please{" "}
          <Link className="text-blue-500 hover:text-blue-900" to={"/login"}>
            Login
          </Link>
        </p>
      </div>
    </div>
  );
};

export default Register;
