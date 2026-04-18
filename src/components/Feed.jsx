import React from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import { useDispatch } from "react-redux";
import { useEffect } from "react";
import { setFeed } from "../utils/feedSlice";
import UserCard from "./UserCard";

const Feed = () => {
  const dispatch = useDispatch();
  const feed = useSelector((store)=>store.feed);;
  useEffect(() => {
    fetchFeed();
  }, []);
  const fetchFeed = async () => {
    if(feed) return;
    const res = await axios.get("http://localhost:3000/feed", {
      withCredentials: true,
    });
    console.log(res.data);
    dispatch(setFeed(res.data.data));

  };

  if(!feed) return

  if(feed.length === 0) return <h1>No feed found</h1>
  return (
    <div>
      {feed && <UserCard user={feed[0]} />}
        
    </div>
  

)
};

export default Feed;
