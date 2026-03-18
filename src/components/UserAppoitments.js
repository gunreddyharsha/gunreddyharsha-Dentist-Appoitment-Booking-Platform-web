import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addAppoitments } from "../utils/userAppoitment";
import { Base_Url } from "../utils/constant";

const UserAppoitments = () => {
  const dispatch = useDispatch();
  const userData = useSelector((store) => store.user.userData);
  const userBookings = useSelector(
    (store) => store.userAppoitments.UserAppoitments,
  );
  const getuserAppointments = async () => {
    if (!userData) return;
    const url =
      userData.role === "admin"
        ? Base_Url + "allAppoitments"
        : Base_Url + "userAppoitments";
    const userAppoitment = await axios.get(url, { withCredentials: true });

    dispatch(addAppoitments(userAppoitment.data.data));
  };
  useEffect(() => {
    getuserAppointments();
  }, [userData]);
  console.log(userData);
  if (!userBookings || userBookings.length === 0) {
    return (
      <h1 className="text-center text-lg font-semibold">No Appoitments</h1>
    );
  }
  return (
    <div className="overflow-x-auto p-4">
      <table className="min-w-full bg-white shadow-md rounded-lg">
        {/* Header */}
        <thead className="bg-blue-500 text-white">
          <tr>
            <th className="py-2 px-4">Patient</th>
            <th className="py-2 px-4">Age</th>
            <th className="py-2 px-4">Gender</th>
            <th className="py-2 px-4">Date</th>
            <th className="py-2 px-4">Dentist</th>
            <th className="py-2 px-4">Clinic</th>
          </tr>
        </thead>
        <tbody>
          {userBookings.map((item) => (
            <tr key={item._id} className="text-center border-b">
              <td className="py-2 px-4">{item.patientName}</td>
              <td className="py-2 px-4">{item.age}</td>
              <td className="py-2 px-4">{item.gender}</td>
              <td className="py-2 px-4">
                {new Date(item.appointmentDate).toLocaleDateString()}
              </td>
              <td className="py-2 px-4">{item.dentistId?.name}</td>
              <td className="py-2 px-4">{item.dentistId?.Clinic_Name}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default UserAppoitments;
