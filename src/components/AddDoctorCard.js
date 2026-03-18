import axios from "axios";
import React, { useState } from "react";
import { Link } from "react-router";
import { Base_Url } from "../utils/constant";

const AddDoctorCard = () => {
  const [name, setName] = useState("");
  const [Qualification, setQualification] = useState("");
  const [experience, setExperience] = useState("");
  const [ClinicName, setClickName] = useState("");
  const [Address, setAddress] = useState("");
  const [photo, setPhoto] = useState("");
  const [Message, setMessage] = useState("");
  const handleAddDoctor = async (e) => {
    e.preventDefault();
    try {
      if (!name || !Qualification || !experience || !ClinicName || !Address) {
        return setMessage("All fields are required");
      }
      const url = Base_Url + "addDentist";
      const DoctorData = await axios.post(
        url,
        {
          name,
          Qualification,
          Experience:experience,
          Clinic_Name:ClinicName,
          Address,
          photo,
        },
        { withCredentials: true },
      );  

      console.log(DoctorData)
      setMessage(DoctorData.data.message)
    } catch (err) {
      if (err.response?.status === 401) {
        setMessage(err.response?.data?.message);
      }
    }
  };
  return (
    <div className="flex justify-center ">
      <div className="bg-black w-[400px] p-4 flex flex-col items-center rounded-lg">
        <h1 className="text-white text-2xl font-semibold text-center py-3">
          New Doctor
        </h1>
        <form onSubmit={handleAddDoctor}>
          <div className="my-1">
            <label className="text-white ">Name: </label>
          </div>
          <input
            placeholder="Enter firstname"
            className="py-1 px-2 w-[300px] rounded-md"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="my-1">
            <label className="text-white ">Qualification: </label>
          </div>
          <input
            placeholder="Enter lastname"
            className="py-1 px-2 w-[300px] rounded-md"
            value={Qualification}
            onChange={(e) => setQualification(e.target.value)}
          />
          <div className="my-1">
            <label className="text-white ">Experience: </label>
          </div>
          <input
            placeholder="Enter Experience "
            className="py-1 px-2 w-[300px] rounded-md"
            value={experience}
            onChange={(e) => setExperience(e.target.value)}
          />

          <div className="my-1">
            <label className="text-white ">photo: </label>
          </div>
          <input
            placeholder="Enter EmailId"
            className="py-1 px-2 w-[300px] rounded-md"
            value={photo}
            onChange={(e) => setPhoto(e.target.value)}
          />
          <div className="my-1">
            <label className="text-white">ClinicName</label> <br />
          </div>
          <input
            placeholder="Enter Password"
            className="py-1 px-2 w-[300px] rounded-md"
            value={ClinicName}
            onChange={(e) => setClickName(e.target.value)}
          />
          <br />
          <div className="my-1">
            <label className="text-white">Address</label> <br />
          </div>
          <textarea
            placeholder="Enter Address"
            className="py-1 px-2 w-[300px] rounded-md"
            onChange={(e) => setAddress(e.target.value)}
            value={Address}
          ></textarea>

          <div className="text-center my-4">
            <button
              type="submit"
              className="bg-blue-400 text-white px-3 py-2 rounded-md"
            >
              Add Doctor
            </button>
            <p className="text-white mt-2">{Message}</p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddDoctorCard;
