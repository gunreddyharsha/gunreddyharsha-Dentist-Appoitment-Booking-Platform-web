import  { createSlice } from "@reduxjs/toolkit";

const userSlice=createSlice({
    name:"user",
    initialState:{
        userData:null
    },
    reducers:{
        addUserData:(state,action)=>{
            state.userData=action.payload
        },
        removeUser:(state,payload)=>{
            state.userData=null
        }
    }
}) 
export const {addUserData,removeUser} =userSlice.actions 
export default userSlice.reducer