import React from "react";
import { useEffect } from "react";
import axios from "axios";
import { BASE_URL } from "../utils/constant";
import { useDispatch } from "react-redux";
import { addConnections } from "../utils/connectonSlice";
import { useSelector } from "react-redux";
const Connections = () => {
  const connectionData = useSelector((store) => store.connection);
  const dispatch = useDispatch();
  const fetchConnection = async () => {
    const res = await axios.get(BASE_URL + "user/connections", {
      withCredentials: true,
    });
    console.log(res.data.data[0]);
    dispatch(addConnections(res.data.data));
  };

  useEffect(() => {
    fetchConnection();
  }, []);

  if (!connectionData) return;
  if (connectionData.length === 0) return <h1>No connection found</h1>;
  return (
    <div className="text-center  my-10">
      <h1 className="text-2xl text-bold">Connections</h1>
      {connectionData.map((connection) => {
        const {about, firstName,lastName, photoUrl} = connection
        return(
            <div className="flex m-4 p-4 rounded-lg bg-base-300 w-1/2 mx-auto">
                <div>
                    <img src={photoUrl} alt="connection image" className="w-20 h-20 rounded-full"/>

                </div>
                <div className="text-left mx-4">
                    <h2>{firstName} {lastName}</h2>
                    <p className="my-2">{about}</p>

                </div>

            </div>
      )
      })}
    </div>
  );
};

export default Connections;
