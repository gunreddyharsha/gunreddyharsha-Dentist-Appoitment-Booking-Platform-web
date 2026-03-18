const { createSlice } = require("@reduxjs/toolkit");

const dentistSlice=createSlice({
    name:"dentist",
    initialState:{
        dentists:null
    },
    reducers:{
        addDentists:(state,action)=>{
            state.dentists=action.payload
        },
        removeDentists:(state,action)=>{
            state.dentists=null
        }
    }
})
export const {addDentists,removeDentists}=dentistSlice.actions 
export default dentistSlice.reducer