const { createSlice } = require("@reduxjs/toolkit");


const AppSlice =createSlice({
    name:"userApp",
    initialState:{
        UserAppoitments:null
    },
    reducers:{
        addAppoitments:(state,action)=>{
            state.UserAppoitments=action.payload
        },
        removeAppoitements:(state,action)=>{
 state.UserAppoitments=null
        }
    }
}) 
export const {addAppoitments,removeAppoitements}=AppSlice.actions 
export default AppSlice.reducer