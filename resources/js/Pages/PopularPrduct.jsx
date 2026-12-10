import ProductComponent from "../Pages/Frontend/Components/ProductComponent";

export default function PopularProduct({ products = [] }) {
  return (
    <section className="my-lg-14 my-8">
      <div className="container">
        <div className="row"><div className="col-12 mb-6"><h3 className="mb-0">Popular Products</h3></div></div>
        <div className="row g-4 row-cols-lg-5 row-cols-2 row-cols-md-3">
          {products.map((product) => <ProductComponent key={product.id} product={product} />)}
        </div>
      </div>
    </section>
  );
}
