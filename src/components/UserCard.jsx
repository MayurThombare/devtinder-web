import axios from "axios";
import React from "react";
import { BASE_URL } from "../utils/constant";
import { useDispatch } from "react-redux";
import { removeFeed } from "../utils/feedSlice";

const UserCard = ({user}) => {
  const dispatch = useDispatch();
    const {_id,firstName, lastName, about, photoUrl} = user;

    const handleSendRequest =async (state, _id)=>{
      try {

        const res = await axios.post(BASE_URL+"request/send/"+state+"/"+_id,{}, {withCredentials:true})
        console.log(res);
        dispatch(removeFeed(_id));
        
        
      } catch (error) {
        
      }
      
    }
  return (
    <div className="card bg-base-300 w-96 shadow-sm my-5 flex justify-start mx-5">
      <figure>
        <img
          src={photoUrl}
          alt="Shoes"
        />
      </figure>
      <div className="card-body">
        <h2 className="card-title">{firstName} {lastName}</h2>
        <p>
            {about}
        </p>
        <div className="card-actions justify-start my-2">
          <button className="btn btn-primary" onClick={()=>handleSendRequest("ignored", _id)}>Ignore</button>
          <button className="btn btn-secondary" onClick={()=>handleSendRequest("interested", _id)}>Intrested</button>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
