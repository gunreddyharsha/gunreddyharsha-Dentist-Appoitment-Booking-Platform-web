import axios from "axios";
import React, { useState } from "react";
import { useDispatch } from "react-redux";

import { Link, useNavigate } from "react-router-dom";
import { addUserData } from "../utils/UserSlice";
import { Base_Url } from "../utils/constant";

const Signup = () => {
  const [firstName, setFirstName] = useState("");
  const [lastName, SetLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setrole] = useState("user");
  const [errorMsg, setErrormsg] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const url = Base_Url + "signup";
      const signupData = await axios.post(
        url,
        { firstName, lastName, email, password, role },
        { withCredentials: true },
      );
      console.log(signupData);
      dispatch(addUserData(signupData.data.data));
      if (signupData.data.data.role === "user") {
        navigate("/dentist");
      } else {
        navigate("/addDoctor");
      }
    } catch (err) {
      console.log(err.response?.status);
      if (err.response?.status === 401) {
        setErrormsg(err.response?.data?.message);
      }
    }
  };
  console.log(role);
  return (
    <div className="flex justify-center items-center h-[100vh]">
      <div className="bg-black w-[400px] p-4 flex flex-col items-center rounded-lg">
        <h1 className="text-white text-2xl font-semibold text-center py-3">
          Sign Up
        </h1>
        <form onSubmit={handleSignup}>
          <div className="my-1">
            <label className="text-white ">FirstName: </label>
          </div>
          <input
            placeholder="Enter firstname"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => setFirstName(e.target.value)}
            value={firstName}
          />
          <div className="my-1">
            <label className="text-white ">LastName: </label>
          </div>
          <input
            placeholder="Enter lastname"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => SetLastName(e.target.value)}
            value={lastName}
          />
          <div className="my-1">
            <label className="text-white ">role: </label>
          </div>
          <select
            className="py-1 px-2 w-[300px] rounded-md"
            value={role}
            onChange={(e) => setrole(e.target.value)}
          >
            <option value="user">user</option>
            <option value="admin">admin</option>
          </select>

          <div className="my-1">
            <label className="text-white ">Email: </label>
          </div>
          <input
            placeholder="Enter EmailId"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => setEmail(e.target.value)}
            value={email}
          />
          <div className="my-1">
            <label className="text-white">Password</label> <br />
          </div>
          <input
            placeholder="Enter Password"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => setPassword(e.target.value)}
            value={password}
          />
          <br />
          <div className="text-center my-4">
            <button
              type="submit"
              className="bg-blue-400 text-white px-3 py-2 rounded-md"
            >
              sign up
            </button>
            <p className="text-red-500 mt-2">{errorMsg}</p>
            <Link to="/login">
              <p className="mt-2 text-white">
                new User?<span className="text-blue-500"> Sign In </span> here
              </p>
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Signup;
