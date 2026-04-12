import React, { useEffect, useState } from "react";
import axios from "axios";
import { useDispatch } from "react-redux";
import { adduser } from "../utils/userSlice";
import { useNavigate } from "react-router-dom";
const Login = () => {
  const [emailId, setEmailId] = useState("mayur@gmail.com");
  const [password, setPassword] = useState("mayurThombare@786");
  const dispatch = useDispatch();
  const navigate = useNavigate();
  useEffect(()=>{
    handleLogin
  },[])

  const handleLogin = async () => {
    try {
      const res = await axios.post("http://localhost:3000/login", {
        emailId,
        password,
      }, {withCredentials:true});
      
      console.log(res.data);

      dispatch(adduser(res.data));

      navigate("/feed")

    } catch (error) {
        console.error(error);
    }
  };
  return (
    <div className="flex justify-center items-center min-h-screen -mt-8">
      <div className="card card-border bg-base-300 w-96 ">
        <div className="card-body  ">
          <h2 className="card-title flex justify-center ">Login</h2>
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
            <button className="btn btn-primary" onClick={handleLogin}>Login</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
