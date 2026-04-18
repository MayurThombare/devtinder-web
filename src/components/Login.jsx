import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { adduser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
import { BASE_URL } from "../utils/constant";
const Login = () => {
  const [emailId, setEmailId] = useState("mayur@gmail.com");
  const [password, setPassword] = useState("mayurThombare@786");
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [isLoginForm, setIsLoginForm] = useState(true);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const res = await axios.post(
        "http://localhost:3000/login",
        {
          emailId,
          password,
        },
        { withCredentials: true },
      );

      console.log(res.data);

      dispatch(adduser(res.data));

      navigate("/feed");
    } catch (error) {
      console.error(error);
    }
  };

  const handleSignUp = async () =>{
    try {

      const res = await axios.post(BASE_URL+"signup",{
        emailId,firstName, lastName, password
      },{withCredentials:true});

      dispatch(adduser(res.data.data));

      navigate("/profile");
      
    } catch (error) {
      
    }
  }
  return (
    <div className="flex justify-center items-center min-h-screen -mt-8">
      <div className="card card-border bg-base-300 w-96 ">
        <div className="card-body  ">
          <h2 className="card-title flex justify-center ">
            {isLoginForm ? "Login" : "Sign Up"}
          </h2>
          {!isLoginForm && (
            <>
              {" "}
              <fieldset className="fieldset py-2">
                <legend className="fieldset-legend">First Name </legend>
                <input
                  type="text"
                  className="input"
                  value={firstName}
                  onChange={(e) => setFirstName(e.target.value)}
                  placeholder="Type here"
                />
              </fieldset>
              <fieldset className="fieldset py-2">
                <legend className="fieldset-legend">Last Name </legend>
                <input
                  type="text"
                  className="input"
                  value={lastName}
                  onChange={(e) => setLastName(e.target.value)}
                  placeholder="Type here"
                />
              </fieldset>
            </>
          )}

          <fieldset className="fieldset py-2">
            <legend className="fieldset-legend">Email {emailId}</legend>
            <input
              type="email"
              className="input"
              value={emailId}
              onChange={(e) => setEmailId(e.target.value)}
              placeholder="Type here"
            />
          </fieldset>
          <fieldset className="fieldset py-2">
            <legend className="fieldset-legend">Password {password}</legend>
            <input
              type="password"
              className="input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Type here"
            />
          </fieldset>
          <div className="card-actions justify-center my-2">
            <button className="btn btn-primary" onClick={isLoginForm ? handleLogin : handleSignUp}>
              {isLoginForm ? "Login" : "Sign Up"}
            </button>
          </div>
          <p className="p-2 underline cursor-pointer" onClick={()=>setIsLoginForm((value)=>!value)}> {isLoginForm ? "click here to sign up" : "click here to login"}</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
