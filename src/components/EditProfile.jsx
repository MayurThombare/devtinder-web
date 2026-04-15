import React, { useEffect, useState } from "react";
import axios from "axios";

import { BASE_URL } from "../utils/constant";
import { useDispatch } from "react-redux";
import { adduser } from "../utils/userSlice";

const EditProfile = ({ user }) => {
  const dispatch = useDispatch();

  const [firstName, setFirstName] = useState(user.firstName);
  const [lastName, setLastName] = useState(user.lastName);
  const [age, setAge] = useState(user.age);
  const [gender, setGender] = useState(user.gender);
  const [about, setAbout] = useState(user.about);
  const [showToast, setShowToast] = useState(false);

  const handleEdit = async () => {
    try {
      const res = await axios.patch(
        BASE_URL + "profile/edit",
        {
          firstName,
          lastName,
          gender,
          age,
          about,
        },
        { withCredentials: true },
      );

      console.log(res.data);

      dispatch(adduser(res?.data?.data));
      setShowToast(true);
      setTimeout(() => {
        setShowToast(false);
      }, 4000);
    } catch (error) {
      console.error(error);
    }
  };
  return (
    <>
    <div className="flex justify-center items-center min-h-screen -mt-8">
      <div className="card card-border bg-base-300 w-96 ">
        <div className="card-body  ">
          <h2 className="card-title flex justify-center ">Edit</h2>
          <fieldset className="fieldset py-2">
            <legend className="fieldset-legend">First Name</legend>
            <input
              type="email"
              className="input"
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Type here"
            />
          </fieldset>
          <fieldset className="fieldset py-2">
            <legend className="fieldset-legend">Last Name</legend>
            <input
              type="text"
              className="input"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Type here"
            />
          </fieldset>
          <fieldset className="fieldset py-2">
            <legend className="fieldset-legend">Age</legend>
            <input
              type="text"
              className="input"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              placeholder="Type here"
            />
            <fieldset className="fieldset py-2">
              <legend className="fieldset-legend">Gender</legend>
              <input
                type="text"
                className="input"
                value={gender}
                onChange={(e) => setGender(e.target.value)}
                placeholder="Type here"
              />
              <fieldset className="fieldset py-2">
                <legend className="fieldset-legend"> About</legend>
                <input
                  type="text"
                  className="input"
                  value={about}
                  onChange={(e) => setAbout(e.target.value)}
                  placeholder="Type here"
                />
              </fieldset>
            </fieldset>
          </fieldset>
          <div className="card-actions justify-center my-2">
            <button className="btn btn-primary" onClick={handleEdit}>
              save profile
            </button>
          </div>
        </div>
      </div>
    </div>
    {showToast && <div className="toast  my-20 flex justify-center  toast-top toast-start">
 
  <div className="alert alert-success">
    <span>profile updated successfully.</span>
  </div>
</div>}
   
    </>
  );
};

export default EditProfile;
