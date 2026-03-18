import axios from "axios";
import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeUser } from "../utils/UserSlice";
import { Link, useNavigate } from "react-router";
import { removeDentists } from "../utils/dentist";
import { removeAppoitements } from "../utils/userAppoitment";
import { Base_Url } from "../utils/constant";

const Header = () => {
  const dispatch = useDispatch();
  const navigator = useNavigate();
  const user = useSelector((store) => store.user.userData);
  const handleLogout = async () => {
    const url = Base_Url + "logout";
    await axios.post(url, {}, { withCredentials: true });
    dispatch(removeUser());
    dispatch(removeDentists());
    dispatch(removeAppoitements());
    navigator("/login");
  };

  return (
    <div className="p-4 flex items-center justify-between mb-3 bg-gray-300 ">
      <h1 className="font-semibold text-2xl">Dentist</h1>
      {user && (
        <div className="flex items-center">
          <ul className="flex items-center">
            {user.role === "user" ? (
              <Link to="/dentist">
                <li className="text-lg mx-4">Home</li>
              </Link>
            ) : (
              <Link to="/addDoctor">
                <li className="text-lg mx-4">Add Doctor</li>
              </Link>
            )}

            <Link to="/Appoitments">
              <li className="text-lg mx-4">Appoitments</li>
            </Link>
          </ul>
          <div>
            <button
              className="text-white bg-red-500 py-1 px-3 rounded-lg mx-4 "
              onClick={handleLogout}
            >
              logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Header;
