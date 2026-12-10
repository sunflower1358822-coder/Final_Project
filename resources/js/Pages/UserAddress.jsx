import { useState } from "react";
//import ProfileLayout from "../layouts/ProfileLayout.jsx";
import { MOCK_USER, MOCK_HOME_ADDRESS, MOCK_OFFICE_ADDRESS } from "./mockData.js";
import { toast } from "react-toastify";

export default function UserAddress() {
  const [home, setHome] = useState(MOCK_HOME_ADDRESS);
  const [office, setOffice] = useState(MOCK_OFFICE_ADDRESS);
  const user = MOCK_USER;
  const makeDefault = (which) => {
    if (which === "home") { setHome({...home,is_default:true}); setOffice({...office,is_default:false}); }
    else { setHome({...home,is_default:false}); setOffice({...office,is_default:true}); }
    toast.success("Default address updated (mock)");
  };
  const Card = ({ addr, type }) => (
    <div className="mb-4 col-xl-5 col-lg-6 col-xxl-4 col-12">
      <div className="p-6 card card-body">
        <div className="mb-4 form-check">
          <input className="form-check-input" type="radio" name="defaddr" checked={!!addr.is_default} readOnly />
          <label className="form-check-label text-dark text-capitalize">{type}</label>
        </div>
        <address><strong>{user.firstName} {user.lastName}</strong><br />{addr.address},<br />{addr.district}, {addr.city}, {addr.country},<br /></address>
        {!addr.is_default && <button onClick={() => makeDefault(type)} className="btn btn-outline-danger btn-sm col-8">Make Default address</button>}
        <div className="mt-4"><a href="#!" className="text-inherit me-3" onClick={e=>e.preventDefault()}>Edit</a><a href="#!" className="text-danger" onClick={e=>{e.preventDefault(); toast.info("Deleted (mock)");}}>Delete</a></div>
      </div>
    </div>
  );
  return (
    <ProfileLayout>
      <div className="py-6 p-md-6 p-lg-10">
        <div className="mb-6 d-flex justify-content-between"><h2 className="mb-0">Address</h2><a href="#!" className="btn btn-outline-primary btn-sm" onClick={e=>e.preventDefault()}>Add a new address</a></div>
        <div className="row">
          {home && <Card addr={home} type="home" />}
          {office && <Card addr={office} type="office" />}
        </div>
      </div>
    </ProfileLayout>
  );
}
