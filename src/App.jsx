import { useState } from "react";
import NavBar from "./components/NavBar";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Body from "./components/Body";
import Login from "./components/Login";
import Profile from "./components/Profile";
import {Provider} from "react-redux";
import appStore from "./utils/appStore"
import Feed from "./components/Feed";
import Connections from "./components/Connections";
import ConnectionReq from "./components/ConnectionReq";

function App() {
  return (
    <>
    <Provider store={appStore}>
    <BrowserRouter basename="/">
    <Routes>
      <Route path="/" element = {<Body />} >
      <Route path="/login" element = {<Login />}/>
      <Route path="/profile" element = {<Profile />}/>
      <Route path="/feed" element={ <Feed />} />
      <Route path="/connection" element= {<Connections />}/>
      <Route path="/connectionRequest" element={<ConnectionReq /> }/>
      
      </Route>
    </Routes>
    </BrowserRouter>
    </Provider>
     
    </>
  );
}

export default App;
