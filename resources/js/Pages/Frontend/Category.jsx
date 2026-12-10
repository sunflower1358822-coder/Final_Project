import { useEffect } from "react";
import { Link } from "@inertiajs/react";
import $ from "jquery";
import "slick-carousel";

export default function Category({ categories = [] }) {
  useEffect(() => {
    const slider = $(".category-slider");
    if (!slider.length || typeof slider.slick !== "function") return;
    slider.slick({
      infinite: true, slidesToShow: 6, slidesToScroll: 1, autoplay: true, dots: false, arrows: true,
      prevArrow: '<span class="slick-prev"><i class="feather-icon icon-chevron-left"></i></span>',
      nextArrow: '<span class="slick-next"><i class="feather-icon icon-chevron-right"></i></span>',
      responsive: [
        { breakpoint: 1400, settings: { slidesToShow: 4, slidesToScroll: 4 } },
        { breakpoint: 820, settings: { slidesToShow: 2, slidesToScroll: 1 } },
        { breakpoint: 480, settings: { slidesToShow: 2, slidesToScroll: 1 } },
      ],
    });
    return () => { if (slider.hasClass("slick-initialized")) slider.slick("unslick"); };
  }, [categories]);
  return (
    <section className="mb-lg-10 mt-lg-14 my-8">
      <div className="container">
        <div className="row"><div className="col-12 mb-6"><h3 className="mb-0">Featured Categories</h3></div></div>
        <div className="category-slider">
          {categories.map((category) => (
            <div className="item px-2" key={category.slug}>
              <Link to={`/category/${category.slug}`} className="text-decoration-none text-inherit d-block text-center py-3">
                <div className="mx-auto mb-3 d-flex align-items-center justify-content-center bg-light" style={{ width: 88, height: 88, borderRadius: "50%", overflow: "hidden" }}>
                  <img src={`/images/categories/${category.image}`} alt={category.name} style={{ maxWidth: 60, maxHeight: 60, objectFit: "contain" }} />
                </div>
                <div className="fw-semibold text-dark" style={{ fontSize: 14, lineHeight: 1.3 }}>{category.name}</div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
