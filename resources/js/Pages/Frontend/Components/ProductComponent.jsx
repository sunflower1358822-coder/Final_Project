import { Link } from "react-router-dom";
//import { addToCart } from "../utils/CartWishManage.js";
import { toast } from "react-toastify";

export default function ProductComponent({ product }) {
  if (!product) return null;
  let images = [];
  try { const p = JSON.parse(product.image || "[]"); images = Array.isArray(p) ? p : [p]; } catch { images = []; }
  const img = images[0] || "placeholder-img.jpg";
  const cat = product.category || { slug: "category", name: product.categoryName || "" };
  const onAdd = (e) => { e.preventDefault(); addToCart(product, 1); toast.success("Added to cart"); };
  return (
    <div className="col">
      <div className="card card-product h-100">
        <div className="card-body d-flex flex-column">
          <div className="text-center position-relative">
            {product.tag ? <div className="position-absolute top-0 start-0"><span className="badge bg-danger">{product.tag}</span></div> : null}
            <Link to={`/product/${cat.slug}/${product.slug}`}>
              <img src={`/images/products/${img}`} alt={product.name} className="mb-3 img-fluid" style={{height:180,objectFit:"contain"}} />
            </Link>
            <div className="card-product-action">
              <a href="#!" onClick={(e)=>e.preventDefault()} className="btn-action" title="Wishlist"><i className="bi bi-heart"></i></a>
            </div>
          </div>
          <div className="mb-1 text-small"><Link to={`/category/${cat.slug}`} className="text-decoration-none text-muted"><small>{cat.name}</small></Link></div>
          <h2 className="fs-6"><Link to={`/product/${cat.slug}/${product.slug}`} className="text-inherit text-decoration-none">{product.name}</Link></h2>
          <div className="mt-auto d-flex justify-content-between align-items-center">
            <div>
              {product.sale_price ? <><span className="text-dark">${Number(product.sale_price).toFixed(2)}</span> <span className="text-decoration-line-through text-muted">${Number(product.price).toFixed(2)}</span></> : <span className="text-dark">${Number(product.price).toFixed(2)}</span>}
            </div>
            <div>
              <a href="#!" onClick={onAdd} className="btn main-theme btn-sm">
                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="feather feather-plus"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg> Add
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
