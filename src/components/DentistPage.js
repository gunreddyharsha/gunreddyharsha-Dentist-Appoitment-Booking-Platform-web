import axios from "axios";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addDentists } from "../utils/dentist";
import DentistCard from "./DentistCard";
import { Base_Url } from "../utils/constant";

const DentistPage = () => {
  const dispatch = useDispatch();
  const Alldentists = useSelector((store) => store.dentist.dentists);

  const getDentistData = async () => {
    try {
      
      if (Alldentists) return; 
      const url = Base_Url + "dentists";
      const totalData = await axios.get(
        url,
        {
          withCredentials: true,
        },
      );
      console.log(totalData.data.data)
      dispatch(addDentists(totalData.data.data));
    } catch (err) {
      console.error(err);
    }
  };
  useEffect(() => {
    getDentistData();
  }, []);

  if (!Alldentists) {
    return 
  }
  
  return (
    <div >
      <h1 className="text-xl font-semibold text-center my-2 ">Dentists</h1>
      {Alldentists.map((each) => (
        <DentistCard key={each._id} each={each} />
      ))}
    </div>
  );
};

export default DentistPage;
