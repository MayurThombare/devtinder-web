import React from "react";
import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSelector } from "react-redux";
import { addRequest, removeRequest } from "../utils/requestSlice";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
const ConnectionReq = () => {
  const dispatch = useDispatch();

  const requests = useSelector((store) => store.request);

  const fetchRequests = async () => {
    try {
      const res = await axios.get(BASE_URL + "user/requests/received", {
        withCredentials: true,
      });
      console.log(res.data.data[0].fromUserId);
      dispatch(addRequest(res.data.data));
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    fetchRequests();
  }, []);

  const reviewRequest = (status, _id) =>{
    const res = axios.post(BASE_URL+"request/review/"+status+"/"+_id,{},{withCredentials:true})
    console.log(res);
    dispatch(removeRequest(_id))
  }

  if (!requests) return;
  if (requests.length === 0) return <h1>No request found</h1>;
  return (
    <div className="text-center  my-10">
      <h1 className="text-2xl text-bold">Connections Request</h1>
      {requests.map((request) => {
        const { about, firstName, lastName, photoUrl,_id } = request.fromUserId;
        return (
          <div className="flex m-4 p-4 justify-center items-center rounded-lg bg-base-300 w-1/2 mx-auto">
            <div>
              <img
                src={photoUrl}
                alt="connection image"
                className="w-20 h-20 rounded-full"
              />
            </div>
            <div className="text-left mx-4">
              <h2>
                {firstName} {lastName}
              </h2>
              <p className="my-2">{about}</p>
              </div>
              <div className="flex gap-2">
                <button className="btn btn-active btn-primary" onClick={()=> reviewRequest("accepted",request._id)}>Accept</button>
                <button className="btn btn-active btn-secondary" onClick={()=>reviewRequest("rejected",request._id)}>
                  Reject
                </button>
              </div>
            
          </div>
        );
      })}
    </div>
  );
};

export default ConnectionReq;
