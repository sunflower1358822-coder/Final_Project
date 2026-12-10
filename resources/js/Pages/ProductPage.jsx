import { useState } from "react";
import { Link, useParams } from "react-router-dom";
//import FrontendLayout from "../layouts/FrontendLayout.jsx";
import { MOCK_PRODUCTS } from "../mockData.js";
//import { addToCart } from "../utils/CartWishManage.js";
import { toast } from "react-toastify";

export default function ProductPage() {
  const { productSlug } = useParams();
  const product = MOCK_PRODUCTS.find(p => p.slug === productSlug) || MOCK_PRODUCTS[0];
  let images = []; try { const p = JSON.parse(product.image||"[]"); images = Array.isArray(p)?p:[p]; } catch { images = []; }
  const [quantity, setQuantity] = useState(1);
  const change = (inc) => setQuantity(q => Math.max(1, q + (inc ? 1 : -1)));
  return (
    
      <main>
        <section className="mt-8">
          <div className="container">
            <div className="row">
              <div className="col-md-5 col-xl-6">
                <div className="product" id="product">
                  {images.map((image, i) => (
                    <div key={i}><div className="d-flex justify-content-center"><img className="w-50" src={`/images/products/${image}`} alt={product.name} /></div></div>
                  ))}
                </div>
              </div>
              <div className="col-md-7 col-xl-6">
                <div className="mt-6 ps-lg-10 mt-md-0">
                  <Link to={`/category/${product.category.slug}`} className="mb-4 d-block">{product.category.name}</Link>
                  <h1 className="mb-1">{product.name}</h1>
                  <div className="fs-4">
                    {product.sale_price ? <>
                      <span className="fw-bold text-dark">${Number(product.sale_price).toFixed(2)}</span>{" "}
                      <span className="text-decoration-line-through text-muted">${Number(product.price).toFixed(2)}</span>
                    </> : <span className="text-muted">${Number(product.price).toFixed(2)}</span>}
                  </div>
                  <hr className="my-6" />
                  <div>
                    <div className="input-group input-spinner">
                      <input onClick={() => change(false)} type="button" value="-" className="button-minus btn btn-sm" />
                      <input type="number" name="quantity" className="quantity-field form-control-sm form-input text-center" value={quantity} onChange={(e)=>setQuantity(Math.max(1, Number(e.target.value)||1))} />
                      <input onClick={() => change(true)} type="button" value="+" className="button-plus btn btn-sm" />
                    </div>
                  </div>
                  <div className="mt-3 row justify-content-start g-2 align-items-center">
                    <div className="col-xxl-4 col-lg-4 col-md-5 col-5 d-grid">
                      <button onClick={() => { addToCart(product, quantity); toast.success("Added to cart"); }} type="button" className="btn main-theme">
                        <i className="feather-icon icon-shopping-bag me-2"></i> Add to cart
                      </button>
                    </div>
                    <div className="col-md-4 col-4">
                      <a className="btn btn-light" href="#!" onClick={e=>e.preventDefault()} aria-label="Wishlist"><i className="feather-icon icon-heart"></i></a>
                    </div>
                  </div>
                  <hr className="my-6" />
                  <div><span>Shipping: </span><span><small>01 day shipping. <span className="text-muted">( Free pickup today)</span></small></span></div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    
  );
}
