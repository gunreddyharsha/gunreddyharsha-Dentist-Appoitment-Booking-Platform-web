import React, { useState } from "react";
import { useNavigate } from "react-router";
import Popup from "./Popup";

const DentistCard = ({ each }) => {

  console.log(each);
  const {_id, name, photo, Qualification, Experience, Clinic_Name, Address } = each;
  const [showpopUp, setShowPopup] = useState(false);
 

  return (
    <div className="flex justify-center">
      <div className="flex justify-between items-center bg-gray-200 w-1/2 p-4 mb-4">
        <div className="flex ">
          <div>
            <img
              src={photo?photo:"https://tse2.mm.bing.net/th/id/OIP.svSxRO1pZnNQljHQSXT9pAHaHa?pid=Api&P=0&h=180"}
              alt="pic"
              className="w-[150px] h-[140px] rounded-full"
            />
          </div>
          <div className="ml-4">
            <p className="text-lg font-semibold text-blue-400">{name}</p>
            <p>{Qualification}</p>
            <p className="text-gray-500">
              {Experience + " years of Experience "}
            </p>
            <p className="text-lg font-semibold">{Clinic_Name}</p>
            <p>{Address}</p>
          </div>
        </div>
        <div>
          <button
            className="bg-blue-400 text-white px-3 py-2 rounded-md"
            onClick={()=>setShowPopup(true)}
          >
            Book Appoitment
          </button>
          {
            showpopUp&&<Popup closePopup={() => setShowPopup(false) } id={_id}/>
          }
        </div>
      </div>
    </div>
  );
};

export default DentistCard;
