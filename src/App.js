import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Body from "./components/Body";
import Login from "./components/Login";
import Signup from "./components/Signup";
import { Provider } from "react-redux";
import Appstore from "./utils/AppStore";
import DentistPage from "./components/DentistPage";
import UserAppoitments from "./components/UserAppoitments";
import AddDoctorCard from "./components/AddDoctorCard";

function App() {
  return (
    <div>
      <Provider store={Appstore}>
        <BrowserRouter>
          <Routes>
            <Route path="/" element={<Body />}>
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/dentist" element={<DentistPage />} />
              <Route path="/Appoitments" element={<UserAppoitments />} />
              <Route path="/addDoctor" element={<AddDoctorCard />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </Provider>
    </div>
  );
}

export default App;
