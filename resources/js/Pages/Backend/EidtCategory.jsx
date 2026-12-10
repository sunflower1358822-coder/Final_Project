import { useState, useRef } from "react";
import { Link, router,  usePage } from "@inertiajs/react";
//import { MOCK_CATEGORIES } from "../mockData";
import BackendLayout from "../Backend/Layout/BackendLayout";
import { toast } from "react-toastify";

export default function AddCategory() {
//const {id} =  useParams();
const {category} = usePage().props;
//  const nav = useNavigate();
 // const cat = MOCK_CATEGORIES.find(c => String(c.id) === String(id) || MOCK_CATEGORIES[0]);
  const [form, setForm] = useState({ id: category.id, name: category.name, slug:category.slug });
  const [preview, setPreview] = useState(category.image ? `/storage/${category.image}` : null);
 const fileInupt = useRef(null);
 const onFile = (e) => {
    const f = e.target.files ?.[0];
    if(f) setPreview(URL.createObjectURL(f));
 }
 const submit= (e) =>{
    e.preventDefault();
    const file = fileInupt.current?.files?.[0];
    if(!file && !preview){
        toast.error("Please slect a category image.");
        return;
    }
    const data = new FormData();
    data.append("name", form.name);
    data.append("slug", form.slug);
    if(file) data.append("image", file);
    router.post("/admin/updatecategory/" + form.id, data);
 };
  return (
    <BackendLayout>
      <div className="mb-8 row"><div className="col-md-12"><div className="d-md-flex justify-content-between align-items-center"><div>
        <h2>Edit Category</h2><nav aria-label="breadcrumb"><ol className="mb-0 breadcrumb"><li className="breadcrumb-item">
    <Link href="/dashboard" className="text-inherit">Dashboard</Link></li><li className="breadcrumb-item"><Link href="/dashboard/categories" className="text-inherit">Categories</Link></li><li className="breadcrumb-item active" aria-current="page">Add Category</li></ol></nav></div><div>
        <Link href="/dashboard/categories" className="btn btn-light">Back to Categories</Link></div></div></div></div>
      <div className="row"><div className="col-lg-12 col-12">
        <div className="mb-6 border-0 shadow card">
        <form onSubmit={submit} className="p-6 card-body">
          <h4 className="mb-5 h5">Category Image</h4>
          <div className="mb-4 d-flex"><div className="position-relative">
            {preview ? <img className="image icon-shape icon-xxxl bg-light rounded-4" src={preview} alt="preview" /> : <div className="icon-shape icon-xxxl bg-light rounded-4 d-flex align-items-center justify-content-center text-muted">No image</div>}
        <div className="top-0 file-upload position-absolute end-0 mt-n2 me-n1"><input onChange={onFile} type="file" accept="image/*" className="file-input" /><span className="bg-white icon-shape icon-sm rounded-circle"><i className="fas fa-pencil-alt text-muted" style={{fontSize:12}}></i></span></div>
          </div></div>
          <h4 className="mt-5 mb-4 h5">Category Information</h4>
          <div className="row">
            <div className="mb-3 col-lg-6">
            <label className="form-label">Category Name</label>
            <input type="text" className="form-control" placeholder="Category Name" value={form.name} onChange={e=>setForm(f=>({...f,name:e.target.value}))} required /></div>
            <div className="mb-3 col-lg-6"><label className="form-label">Slug</label><input type="text" className="form-control" placeholder="Slug" value={form.slug} onChange={e=>setForm(f=>({...f,slug:e.target.value}))} required /></div>
            <div className="col-lg-12"><button type="submit" className="btn main-theme">Update Category</button></div>
          </div>
        </form>
      </div></div></div>
    </BackendLayout>
  );
}
