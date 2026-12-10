
import { useState } from "react";
import { Link, router } from "@inertiajs/react";
import BackendLayout from "./Layout/BackendLayout";
import { toast } from "react-toastify";

export default function AddCategory() {

    const [form, setForm] = useState({
        name: "",
        slug: ""
    });

    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [loading, setLoading] = useState(false);

    // Generate slug automatically
    const handleName = (e) => {
        const name = e.target.value;

        setForm({
            name: name,
            slug: name
                .toLowerCase()
                .trim()
                .replace(/\s+/g, "-")
                .replace(/[^a-z0-9-]/g, "")
        });
    };

    // Image preview and file selection
    const onFile = (e) => {
        const file = e.target.files?.[0];

        if (file) {
            setImage(file);
            setPreview(URL.createObjectURL(file));
        }
    };

    // Submit form
    const submit = (e) => {
        e.preventDefault();

        if (!image) {
            toast.error("Please select a category image.");
            return;
        }

        const data = new FormData();

        data.append("name", form.name);
        data.append("slug", form.slug);
        data.append("image", image);

        setLoading(true);

        router.post("/admin/storecategory", data, {
            forceFormData: true,

            onSuccess: () => {
                toast.success("Category added successfully!");
            },

            onError: (errors) => {
                Object.values(errors).forEach((message) => {
                    toast.error(message);
                });
            },

            onFinish: () => {
                setLoading(false);
            }
        });
    };

    return (
        <BackendLayout>

            <div className="mb-8 row">
                <div className="col-md-12">
                    <div className="d-md-flex justify-content-between align-items-center">

                        <div>
                            <h2>Add Category</h2>

                            <nav aria-label="breadcrumb">
                                <ol className="mb-0 breadcrumb">
                                    <li className="breadcrumb-item">
                                        <Link href="/dashboard">Dashboard</Link>
                                    </li>

                                    <li className="breadcrumb-item">
                                        <Link href="/dashboard/categories">
                                            Categories
                                        </Link>
                                    </li>

                                    <li className="breadcrumb-item active">
                                        Add Category
                                    </li>
                                </ol>
                            </nav>
                        </div>

                        <Link
                            href="/dashboard/categories"
                            className="btn btn-light"
                        >
                            Back to Categories
                        </Link>

                    </div>
                </div>
            </div>

            <div className="row">
                <div className="col-lg-12 col-12">

                    <div className="mb-6 border-0 shadow card">

                        <form onSubmit={submit} className="p-6 card-body">

                            <h4 className="mb-5 h5">
                                Category Image
                            </h4>

                            <div className="mb-4 d-flex">
                                <div className="position-relative">

                                    {preview ? (
                                        <img
                                            className="image icon-shape icon-xxxl bg-light rounded-4"
                                            src={preview}
                                            alt="Category Preview"
                                        />
                                    ) : (
                                        <div className="icon-shape icon-xxxl bg-light rounded-4 d-flex align-items-center justify-content-center text-muted">
                                            No image
                                        </div>
                                    )}

                                    <div className="top-0 file-upload position-absolute end-0 mt-n2 me-n1">

                                        <input
                                            onChange={onFile}
                                            type="file"
                                            accept="image/jpeg,image/png,image/jpg,image/gif,image/svg+xml"
                                            className="file-input"
                                        />

                                        <span className="bg-white icon-shape icon-sm rounded-circle">
                                            <i className="fas fa-pencil-alt text-muted"></i>
                                        </span>

                                    </div>
                                </div>
                            </div>

                            <h4 className="mt-5 mb-4 h5">
                                Category Information
                            </h4>

                            <div className="row">

                                <div className="mb-3 col-lg-6">
                                    <label className="form-label">
                                        Category Name
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Category Name"
                                        value={form.name}
                                        onChange={handleName}
                                        required
                                    />
                                </div>

                                <div className="mb-3 col-lg-6">
                                    <label className="form-label">
                                        Slug
                                    </label>

                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Slug"
                                        value={form.slug}
                                        onChange={(e) =>
                                            setForm({
                                                ...form,
                                                slug: e.target.value
                                            })
                                        }
                                        required
                                    />
                                </div>

                                <div className="col-lg-12">
                                    <button
                                        type="submit"
                                        className="btn main-theme"
                                        disabled={loading}
                                    >
                                        {loading ? "Saving..." : "Create Category"}
                                    </button>
                                </div>

                            </div>

                        </form>
                    </div>
                </div>
            </div>

        </BackendLayout>
    );
}
