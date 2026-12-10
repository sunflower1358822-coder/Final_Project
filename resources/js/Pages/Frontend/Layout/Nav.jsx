import {Link} from "@inertiajs/react";
import { useEffect, useState } from "react";
//import { cartList } from "../utils/CartWishManage.js";
import { MOCK_CATEGORIES } from "../../mockData";
export default function Nav(){
    const [categories] = useState(MOCK_CATEGORIES.filter(c => c.status));
  const [cart, setCart] = useState([]);
  const [search, setSearch] = useState("");
  const cartCount = cart.length;
  useEffect(() => {
    const h = (e) => setCart(e.detail?.cartList || []);
    window.addEventListener("cart-updated", h);
    return () => window.removeEventListener("cart-updated", h);
  }, []);
  const filtered = search.trim()
    ? categories.filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
    : [];
    return(
        
        <div className="border-bottom pb-3">
        <nav className="navbar navbar-light py-3">
          <div className="container">
            <div className="row w-100 align-items-center g-3">
              <div className="col-lg-3">
                <Link className="navbar-brand d-flex align-items-center gap-2" href="/">
                  <img src="/images/yha_logo.png" style={{width:48}} alt="YHA" />
                  <span className="fw-bold">YHA Online-Shop</span>
                </Link>
              </div>
              <div className="col-lg-5 position-relative">
                <input className="form-control" placeholder="Search for products" value={search} onChange={e=>setSearch(e.target.value)} />
                {search && (
                  <div className="list-group position-absolute w-100 shadow" style={{zIndex:50}}>
                    {filtered.length ? filtered.map(c => (
                      <Link key={c.slug} href={`/category/${c.slug}`} className="list-group-item list-group-item-action" onClick={()=>setSearch("")}>{c.name}</Link>
                    )) : <div className="list-group-item text-muted">No results</div>}
                  </div>
                )}
              </div>
              <div className="col-lg-4 text-end">
                <div className="d-inline-flex align-items-center gap-3">
                  <Link href="/profile/wishlist" className="text-muted position-relative">
                    <i className="bi bi-heart fs-5"></i>
                    <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill main-theme">2</span>
                  </Link>
                  <Link href="/profile" className="text-muted"><i className="bi bi-person fs-5"></i></Link>
                  <Link href="/checkout" className="text-muted position-relative">
                    <i className="bi bi-bag fs-5"></i>
                    {cartCount > 0 && <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill main-theme">{cartCount}</span>}
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </nav>
        <nav className="navbar navbar-expand-lg navbar-light py-0">
          <div className="container">
            <div className="dropdown me-3">
              <button className="btn main-theme d-flex align-items-center" type="button" data-bs-toggle="dropdown">
                <i className="bi bi-grid me-2"></i> Shop by Category <i className="bi bi-chevron-down ms-2 small"></i>
              </button>
              <ul className="dropdown-menu" style={{minWidth:240, maxHeight:400, overflowY:"auto"}}>
                <li><h6 className="dropdown-header">Categories</h6></li>
                {categories.map(c => (
                  <li key={c.slug}><Link className="dropdown-item" href={`/category/${c.slug}`}><i className="bi bi-tag me-2 text-muted"></i>{c.name}</Link></li>
                ))}
              </ul>
            </div>
            <ul className="navbar-nav flex-row gap-3">
              <li className="nav-item"><Link className="nav-link" href="/">Home</Link></li>
              <li className="nav-item"><a className="nav-link" href="#!">Pages</a></li>
              <li className="nav-item"><a className="nav-link" href="#!">About</a></li>
              <li className="nav-item"><a className="nav-link" href="#!">Contact Us</a></li>
              <li className="nav-item"><Link className="nav-link" href="/dashboard">Dashboard</Link></li>
            </ul>
          </div>
        </nav>
      </div>
    
    )
}