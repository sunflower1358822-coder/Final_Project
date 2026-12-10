import { useState } from "react";
//import FrontendLayout from "../layouts/FrontendLayout.jsx";
//import CheckoutCart from "../components/CheckoutCart.jsx";
import { MOCK_USER, MOCK_HOME_ADDRESS, MOCK_OFFICE_ADDRESS } from "./mockData.js";
import { toast } from "react-toastify";

export default function Checkout() {
  const user = MOCK_USER;
  const home = MOCK_HOME_ADDRESS;
  const office = MOCK_OFFICE_ADDRESS;
  const place = () => {
    localStorage.removeItem("cartList");
    window.dispatchEvent(new CustomEvent("cart-updated", { detail: { cartList: [], totalAmmount: 0 } }));
    toast.success("Order Placed! (mock)");
  };
  return (
    <FrontendLayout>
      <main>
        <section className="mt-8 mb-8 mb-lg-14">
          <div className="container">
            <h1 className="mb-3 fw-bold">Checkout</h1>
            <div className="row">
              <div className="col-xl-7 col-lg-6 col-md-12">
                <div className="accordion accordion-flush" id="accordionFlushExample">
                  <div className="py-4 accordion-item">
                    <div className="d-flex justify-content-between align-items-center">
                      <a href="#!" className="fs-5 text-inherit h4"><i className="feather-icon icon-map-pin me-2 text-muted"></i> Add delivery address</a>
                      <a href="#!" className="btn btn-outline-primary btn-sm" onClick={e=>e.preventDefault()}>Add a new address</a>
                    </div>
                    <div className="mt-5"><div className="row">
                      {home && (
                        <div className="mb-4 col-xl-6 col-lg-12 col-md-6 col-12">
                          <div className="p-6 card card-body">
                            <div className="mb-4 form-check"><input className="form-check-input" type="radio" name="addr" id="homeR" defaultChecked={!!home.is_default} /><label className="form-check-label text-dark" htmlFor="homeR">Home</label></div>
                            <address><strong>{user.firstName} {user.lastName}</strong><br />{home.address},<br />{home.district}, {home.city}, {home.country},<br /><abbr title="Phone">Phone: {user.phone}</abbr></address>
                            {!home.is_default && <button className="btn btn-outline-danger btn-sm col-6">Make Default address</button>}
                            <div className="mt-4"><a href="#!" className="text-inherit me-3">Edit</a><a href="#!" className="text-danger">Delete</a></div>
                          </div>
                        </div>
                      )}
                      {office && (
                        <div className="mb-4 col-xl-6 col-lg-12 col-md-6 col-12">
                          <div className="p-6 card card-body">
                            <div className="mb-4 form-check"><input className="form-check-input" type="radio" name="addr" id="officeR" defaultChecked={!!office.is_default} /><label className="form-check-label text-dark" htmlFor="officeR">Office</label></div>
                            <address><strong>{user.firstName} {user.lastName}</strong><br />{office.address},<br />{office.district}, {office.city}, {office.country},<br /><abbr title="Phone">Phone: {user.phone}</abbr></address>
                            {!office.is_default && <button className="btn btn-outline-danger btn-sm col-8">Make Default address</button>}
                            <div className="mt-4"><a href="#!" className="text-inherit me-3">Edit</a><a href="#!" className="text-danger">Delete</a></div>
                          </div>
                        </div>
                      )}
                    </div></div>
                  </div>
                  <div className="py-4 accordion-item">
                    <a href="#!" className="text-inherit h5"><i className="feather-icon icon-credit-card me-2 text-muted"></i> Payment Method</a>
                    <div className="mt-5">
                      <div className="shadow-none card card-bordered border-primary">
                        <div className="p-6 card-body">
                          <div className="d-flex">
                            <div className="form-check"><input className="form-check-input" type="radio" name="paymentMethod" id="cashonDelivery" checked readOnly /></div>
                            <div className="ms-2"><h5 className="mb-1 h6">Cash on Delivery</h5><p className="mb-0 small">Pay with cash when your order is delivered.</p></div>
                          </div>
                        </div>
                      </div>
                      <div className="mt-5 d-flex justify-content-end"><button onClick={place} className="btn main-theme ms-2">Place Order</button></div>
                    </div>
                  </div>
                </div>
              </div>
              <CheckoutCart />
            </div>
          </div>
        </section>
      </main>
    </FrontendLayout>
  );
}
