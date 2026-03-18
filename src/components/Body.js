import React, { useEffect } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import Header from "./Header";
import { useDispatch, useSelector } from "react-redux";
import { addUserData } from "../utils/UserSlice";
import axios from "axios";
import { Base_Url } from "../utils/constant";

const Body = () => {
  const dispatch = useDispatch();
  const userData = useSelector((store) => store.user.userData);
  const navigate = useNavigate();

  const fetchProfileData = async () => {
    if (userData) return;
    try {
      const url = Base_Url + "profileview";
      const profileData = await axios.get(url, {
        withCredentials: true,
      });

      dispatch(addUserData(profileData.data.userData));
       if (profileData.data.data.role === "user") {
         navigate("/dentist");
       } else {
         navigate("/addDoctor");
       }
    
    } catch (err) {
      if (err.response?.status === 401) {
        navigate("/login");
      }
    }
  };
  useEffect(() => {
    fetchProfileData();
  }, []);
  console.log(userData);

  return (
    <div>
      <>
        <Header />
        <Outlet />
      </>
    </div>
  );
};

export default Body;
