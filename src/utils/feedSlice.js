import { createSlice } from "@reduxjs/toolkit";

const feedSlice = createSlice({
    name:"feed",
    initialState: null,
    reducers:{
        setFeed:(state,action)=>{
            return action.payload
        },
        removeFeed:(state,action)=>{
            const newArray = state.filter((feed)=> feed._id !== action.payload)
            return newArray
        }
    }
})
export const {setFeed, removeFeed} = feedSlice.actions;
export default feedSlice.reducer;