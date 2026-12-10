import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
//import BackendLayout from "../layouts/BackendLayout.jsx";
import { MOCK_CATEGORIES } from "./mockData.js";
//import { toast } from "react-toastify";

export default function AddProduct() {
  const nav = useNavigate();
  const [form, setForm] = useState({ name:"", category_id:"", weight:"", price:"", sale_price:"", tag:"", status:true, slug:"" });
  const [previews, setPreviews] = useState([]);
  const onFiles = (e) => setPreviews(Array.from(e.target.files||[]).map(f=>URL.createObjectURL(f)));
  const submit = (e) => { e.preventDefault(); toast.success("Product Added Successfully (mock)"); nav("/dashboard/products"); };
  const set = (k,v)=>setForm(f=>({...f,[k]:v}));
  return (
    <BackendLayout>
      <div className="mb-8 row">
        <div className="col-md-12">
          <div className="d-md-flex justify-content-between align-items-center">
            <div>
              <h2>Add Product</h2>
              <nav aria-label="breadcrumb"><ol className="mb-0 breadcrumb"><li className="breadcrumb-item"><Link to="/dashboard" className="text-inherit">Dashboard</Link></li><li className="breadcrumb-item"><Link to="/dashboard/products" className="text-inherit">Products</Link></li><li className="breadcrumb-item active" aria-current="page">Add Product</li></ol></nav>
            </div>
            <div><Link to="/dashboard/products" className="btn btn-light">Back to Product</Link></div>
          </div>
        </div>
      </div>
      <div className="row"><div className="col-lg-8 col-12"><div className="mb-6 card card-lg"><div className="p-6 card-body">
        <h4 className="mb-4 h5">Product Information</h4>
        <form onSubmit={submit}><div className="row">
          <div className="mb-3 col-lg-6"><label className="form-label">Title</label><input type="text" className="form-control" placeholder="Product Name" value={form.name} onChange={e=>set("name",e.target.value)} /></div>
          <div className="mb-3 col-lg-6"><label className="form-label">Product Category</label><select value={form.category_id} onChange={e=>set("category_id",e.target.value)} className="form-select"><option value="">Product Category</option>{MOCK_CATEGORIES.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
          <div className="mb-3 col-lg-6"><label className="form-label">Weight</label><input type="text" className="form-control" placeholder="Weight" value={form.weight} onChange={e=>set("weight",e.target.value)} /></div>
          <div className="mb-3 col-lg-6"><label className="form-label">Slug</label><input type="text" className="form-control" placeholder="Slug" value={form.slug} onChange={e=>set("slug",e.target.value)} /></div>
          <div className="mb-3 col-lg-12"><label className="form-label">Status</label><div className="form-check form-switch"><input checked={form.status} onChange={e=>set("status",e.target.checked)} className="form-check-input" type="checkbox" id="pstatus" /><label className="form-check-label" htmlFor="pstatus">Active</label></div></div>
          <div className="mt-5 mb-3 col-lg-12">
            <h4 className="mb-3 h5">Product Images</h4>
            <div className="gap-2 d-flex mb-3" id="previewImg">{previews.map((img,i)=><img key={i} src={img} className="rounded border" style={{width:110,height:110,objectFit:"cover"}} />)}</div>
            <label htmlFor="attachment" className="p-3 text-center border border-2 rounded form-label d-block" style={{borderStyle:"dashed",cursor:"pointer"}}><img src="/images/cloud-upload-svgrepo.svg" className="w-25" alt="" /><div>Attach Media</div></label>
            <input onChange={onFiles} type="file" accept="image/*" id="attachment" className="d-none" multiple />
          </div>
          <div className="mt-3 mb-3 col-lg-12">
            <div className="mb-3"><label className="form-label">Product Price</label><input type="text" className="form-control" placeholder="Enter Product Price" value={form.price} onChange={e=>set("price",e.target.value)} /></div>
            <div className="mb-3"><label className="form-label">Sale Price</label><input type="text" className="form-control" placeholder="Enter Sale Price" value={form.sale_price} onChange={e=>set("sale_price",e.target.value)} /></div>
            <div className="mb-3"><label className="form-label">Tag</label><select value={form.tag} onChange={e=>set("tag",e.target.value)} className="form-select"><option value="">Select Tag</option><option value="Hot">Hot</option><option value="Sale">Sale</option></select></div>
          </div>
          <div className="mb-3 col-12"><button type="submit" className="btn main-theme">Create Product</button></div>
        </div></form>
      </div></div></div></div>
    </BackendLayout>
  );
}
