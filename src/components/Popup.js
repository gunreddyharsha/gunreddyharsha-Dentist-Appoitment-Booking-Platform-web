import axios from "axios";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { Base_Url } from "../utils/constant";

const Popup = ({ closePopup, id }) => {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setgender] = useState("male");
  const user = useSelector((store) => store.user.userData);

  const [AppointmentDates, setDate] = useState("");
  const [message, setMessage] = useState("");

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      if (!name || !age || !gender || !AppointmentDates) {
        return setMessage("All fields are required");
      }
      if (age < 5) {
        return setMessage("Age must be greater than 5");
      }
      const url =
        Base_Url + `booking/${name}/${age}/${gender}/${AppointmentDates}/${id}/${user._id}`;
      const bookingData = await axios.post(url, {}, { withCredentials: true });
      console.log(bookingData.data.message);
      setMessage(bookingData.data.message);
    } catch (err) {
      if (err.status === 401) {
        setMessage(err.response?.data?.message);
      }
    }
  };
  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50">
      <div className="bg-black p-5 rounded-lg">
        <div className="flex justify-between">
          <h1 className="text-xl font-semibold text-center text-white">
            Appoitment Booking
          </h1>
          <button
            onClick={closePopup}
            className="text-white text-right hover:bg-red-700 px-2 py-1 rounded-md "
          >
            ❌
          </button>
        </div>

        <form onSubmit={handleBooking}>
          <div className="my-3">
            <label className="text-white ">name: </label>
          </div>
          <input
            placeholder="Enter name"
            className="py-1 px-2 w-[300px] rounded-md"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="my-3">
            <label className="text-white">age</label> <br />
          </div>
          <input
            placeholder="enter age"
            className="py-1 px-2 w-[300px] rounded-md"
            value={age}
            onChange={(e) => setAge(e.target.value)}
          />
          <br />
          <div className="my-3">
            <label className="text-white">gender</label> <br />
          </div>
          <select
            className="py-1 px-2 w-[300px] rounded-md"
            value={gender}
            onChange={(e) => setgender(e.target.value)}
          >
            <option value="male">male</option>
            <option value="female">Female</option>
            <option value="others">others</option>
          </select>
          <div className="my-3">
            <label className="text-white">date </label> <br />
          </div>
          <input
            
            className="py-1 px-2 w-[300px] rounded-md"
            type="date"
            value={AppointmentDates}
            onChange={(e) => setDate(e.target.value)}
          />
          <div className="text-center my-4">
            <button
              type="submit"
              className="bg-blue-400 text-white px-3 py-2 rounded-md"
            >
              Book
            </button>
            <p className="text-white mt-1">{message}</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Popup;
