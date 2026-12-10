
import { usePage, Link } from "@inertiajs/react";

export default function BackendLayout({ children }) {

    const { url } = usePage();
    const p = url.split("?")[0];

    const isActive = (path) =>
        p === path || p.startsWith(path + "/");

    const ordersOpen = p.startsWith("/dashboard/orders");
    const customersOpen = p.startsWith("/dashboard/customers");

    return (
        <div className="admin-layout">

            {/* Top Navbar */}
            <nav
                className="navbar navbar-expand-lg navbar-glass"
                style={{
                    position: "fixed",
                    top: 0,
                    right: 0,
                    left: 0,
                    zIndex: 1020
                }}
            >
                <div className="container-fluid">

                    <div className="d-flex justify-content-between align-items-center w-100">

                        <div className="d-flex align-items-center">

                            {/* Mobile Menu */}
                            <a
                                className="text-inherit d-block d-xl-none me-4"
                                data-bs-toggle="offcanvas"
                                href="#offcanvasExample"
                                role="button"
                                aria-controls="offcanvasExample"
                            >
                                <i className="bi bi-list fs-4"></i>
                            </a>

                            {/* Search */}
                            <form role="search">
                                <label
                                    htmlFor="search"
                                    className="form-label visually-hidden"
                                >
                                    Search
                                </label>

                                <input
                                    className="form-control"
                                    type="search"
                                    placeholder="Search"
                                    aria-label="Search"
                                    id="search"
                                />
                            </form>

                        </div>

                        {/* Right Navbar */}
                        <div>
                            <ul className="list-unstyled d-flex align-items-center mb-0 ms-5 ms-lg-0">

                                {/* Notification */}
                                <li className="dropdown">

                                    <a
                                        className="position-relative btn-icon btn-ghost-secondary btn rounded-circle"
                                        href="#!"
                                        role="button"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        <i className="bi bi-bell fs-5"></i>

                                        <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger mt-2 ms-n2">
                                            2
                                            <span className="visually-hidden">
                                                unread messages
                                            </span>
                                        </span>
                                    </a>

                                    <div className="dropdown-menu dropdown-menu-end dropdown-menu-lg p-0 border-0">

                                        <div className="border-bottom p-5 d-flex justify-content-between align-items-center">

                                            <div>
                                                <h5 className="mb-1">
                                                    Notifications
                                                </h5>

                                                <p className="mb-0 small">
                                                    You have 2 unread messages
                                                </p>
                                            </div>

                                            <a href="#!" className="text-muted">
                                                <i className="bi bi-x fs-4"></i>
                                            </a>

                                        </div>

                                        <div className="p-5 text-center text-muted small">
                                            Mock notifications
                                        </div>

                                    </div>
                                </li>

                                {/* Admin Profile */}
                                <li className="dropdown ms-4">

                                    <a
                                        href="#!"
                                        role="button"
                                        data-bs-toggle="dropdown"
                                        aria-expanded="false"
                                    >
                                        <img
                                            src="/images/users/admin_user.svg"
                                            alt="Admin"
                                            className="avatar avatar-md rounded-circle border"
                                            style={{
                                                width: 40,
                                                height: 40,
                                                objectFit: "cover"
                                            }}
                                        />
                                    </a>

                                    <div className="dropdown-menu dropdown-menu-end p-0">

                                        <div className="lh-1 px-5 py-4 border-bottom">
                                            <h5 className="mb-1 h6">
                                                Admin
                                            </h5>

                                            <small>admin@example.com</small>
                                        </div>

                                        <div className="border-top px-5 py-3">
                                            <Link href="/">Home</Link>
                                        </div>

                                        <div className="border-top px-5 py-3">
                                            <Link
                                                href="/logout"
                                                method="post"
                                                as="button"
                                                className="dropdown-item"
                                            >
                                                Log Out
                                            </Link>
                                        </div>

                                    </div>
                                </li>

                            </ul>
                        </div>

                    </div>
                </div>
            </nav>

            <div className="main-wrapper">

                {/* Desktop Sidebar */}
                <nav className="navbar-vertical-nav d-none d-xl-block">

                    <div className="navbar-vertical">

                        <div className="px-4 py-5">
                            <Link href="/" className="navbar-brand">
                                <img
                                    src="/images/yha_logo.png"
                                    alt="YHA Online-Shop"
                                    className="w-50"
                                />
                            </Link>
                        </div>

                        <div
                            className="navbar-vertical-content flex-grow-1"
                            data-simplebar=""
                        >

                            <ul className="navbar-nav flex-column" id="sideNavbar">

                                {/* Dashboard */}
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${p === "/dashboard" ? "active" : ""}`}
                                        href="/dashboard"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-house"></i>
                                            </span>

                                            <span className="nav-link-text">
                                                Dashboard
                                            </span>
                                        </div>
                                    </Link>
                                </li>

                                <li className="nav-item mt-6 mb-3">
                                    <span className="nav-label">
                                        Store Managements
                                    </span>
                                </li>

                                {/* Products */}
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive("/dashboard/products") ? "active" : ""}`}
                                        href="/dashboard/products"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-cart"></i>
                                            </span>

                                            <span className="nav-link-text">
                                                Products
                                            </span>
                                        </div>
                                    </Link>
                                </li>

                                {/* Categories */}
                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive("/dashboard/categories") ? "active" : ""}`}
                                        href="/dashboard/categories"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-list-task"></i>
                                            </span>

                                            <span className="nav-link-text">
                                                Categories
                                            </span>
                                        </div>
                                    </Link>
                                </li>

                                {/* Orders */}
                                <li className="nav-item">

                                    <a
                                        className={`nav-link ${ordersOpen ? "" : "collapsed"}`}
                                        href="#!"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#navCategoriesOrders"
                                        aria-expanded={ordersOpen ? "true" : "false"}
                                        aria-controls="navCategoriesOrders"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-bag"></i>
                                            </span>

                                            <span className="nav-link-text">
                                                Orders
                                            </span>
                                        </div>
                                    </a>

                                    <div
                                        id="navCategoriesOrders"
                                        className={`collapse ${ordersOpen ? "show" : ""}`}
                                        data-bs-parent="#sideNavbar"
                                    >
                                        <ul className="nav flex-column">
                                            <li className="nav-item">
                                                <Link
                                                    className={`nav-link ${isActive("/dashboard/orders") ? "active" : ""}`}
                                                    href="/dashboard/orders"
                                                >
                                                    List
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </li>

                                {/* Customers */}
                                <li className="nav-item">

                                    <a
                                        className={`nav-link ${customersOpen ? "" : "collapsed"}`}
                                        href="#!"
                                        data-bs-toggle="collapse"
                                        data-bs-target="#navCustomer"
                                        aria-expanded={customersOpen ? "true" : "false"}
                                        aria-controls="navCustomer"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-people"></i>
                                            </span>

                                            <span className="nav-link-text">
                                                Customers
                                            </span>
                                        </div>
                                    </a>

                                    <div
                                        id="navCustomer"
                                        className={`collapse ${customersOpen ? "show" : ""}`}
                                        data-bs-parent="#sideNavbar"
                                    >
                                        <ul className="nav flex-column">
                                            <li className="nav-item">
                                                <Link
                                                    className={`nav-link ${isActive("/dashboard/customers") ? "active" : ""}`}
                                                    href="/dashboard/customers"
                                                >
                                                    Customers
                                                </Link>
                                            </li>
                                        </ul>
                                    </div>
                                </li>

                            </ul>
                        </div>
                    </div>
                </nav>

                {/* Mobile Sidebar */}
                <nav
                    className="navbar-vertical-nav offcanvas offcanvas-start navbar-offcanvac"
                    tabIndex="-1"
                    id="offcanvasExample"
                >

                    <div className="navbar-vertical">

                        <div className="px-4 py-5 d-flex justify-content-between align-items-center">

                            <Link href="/" className="navbar-brand">
                                <img
                                    src="/images/yha_logo.png"
                                    alt="YHA Online-Shop"
                                    className="w-50"
                                />
                            </Link>

                            <button
                                type="button"
                                className="btn-close"
                                data-bs-dismiss="offcanvas"
                                aria-label="Close"
                            ></button>

                        </div>

                        <div className="navbar-vertical-content flex-grow-1">

                            <ul className="navbar-nav flex-column">

                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${p === "/dashboard" ? "active" : ""}`}
                                        href="/dashboard"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-house"></i>
                                            </span>
                                            <span className="nav-link-text">
                                                Dashboard
                                            </span>
                                        </div>
                                    </Link>
                                </li>

                                <li className="nav-item mt-6 mb-3">
                                    <span className="nav-label">
                                        Store Managements
                                    </span>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive("/dashboard/products") ? "active" : ""}`}
                                        href="/dashboard/products"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-cart"></i>
                                            </span>
                                            <span className="nav-link-text">
                                                Products
                                            </span>
                                        </div>
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive("/dashboard/categories") ? "active" : ""}`}
                                        href="/dashboard/categories"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-list-task"></i>
                                            </span>
                                            <span className="nav-link-text">
                                                Categories
                                            </span>
                                        </div>
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive("/dashboard/orders") ? "active" : ""}`}
                                        href="/dashboard/orders"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-bag"></i>
                                            </span>
                                            <span className="nav-link-text">
                                                Orders
                                            </span>
                                        </div>
                                    </Link>
                                </li>

                                <li className="nav-item">
                                    <Link
                                        className={`nav-link ${isActive("/dashboard/customers") ? "active" : ""}`}
                                        href="/dashboard/customers"
                                    >
                                        <div className="d-flex align-items-center">
                                            <span className="nav-link-icon">
                                                <i className="bi bi-people"></i>
                                            </span>
                                            <span className="nav-link-text">
                                                Customers
                                            </span>
                                        </div>
                                    </Link>
                                </li>

                            </ul>
                        </div>
                    </div>
                </nav>

                {/* Page Content */}
                {children}

            </div>
        </div>
    );
}
