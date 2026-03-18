import  { configureStore }  from "@reduxjs/toolkit" 
import userSlice from "./UserSlice"
import dentistSlice from "./dentist"
import UserAppoitmentsSlice  from "./userAppoitment"
const Appstore = configureStore({
  reducer: {
    user: userSlice,
    dentist: dentistSlice,
    userAppoitments: UserAppoitmentsSlice,
  },
});
 export default Appstore