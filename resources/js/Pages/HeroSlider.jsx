import { useEffect } from "react";
import $ from "jquery";
import "slick-carousel";

export default function HeroSlider() {
  useEffect(() => {
    const slider = $(".hero-slider");
    if (typeof slider.slick !== "function") return;
    slider.slick({
      dots: true,
      arrows: false,
      autoplay: true,
      autoplaySpeed: 3000,
      infinite: true,
      speed: 500,
      slidesToShow: 1,
      slidesToScroll: 1,
    });
    return () => {
      if (slider.hasClass("slick-initialized")) {
        slider.slick("unslick");
      }
    };
  }, []);

  return (
    <section className="mt-8">
      <div className="container">
        <div className="hero-slider ">
          <div style={{ background: "url(/images/banner/slider-1.webp)no-repeat", backgroundSize: "cover", borderRadius: ".5rem", backgroundPosition: "center" }}>
            <div className="ps-lg-12 py-lg-16 col-xxl-5 col-md-7 py-14 px-8 text-xs-center">
              <span className="badge text-bg-warning">Opening Sale Discount 50%</span>
              <h2 className="text-dark display-5 fw-bold mt-4">SuperMarket Daily <br /> Fresh Grocery </h2>
              <p className="lead">Introduced a new model for online grocery shopping
                and convenient home delivery.</p>
              <a href="#!" className="btn btn-dark mt-3">Shop Now <i className="feather-icon icon-arrow-right ms-1"></i></a>
            </div>
          </div>
          <div style={{ background: "url(/images/banner/slider-2.jpg)no-repeat", backgroundSize: "cover", borderRadius: ".5rem", backgroundPosition: "center" }}>
            <div className="ps-lg-12 py-lg-16 col-xxl-5 col-md-7 py-14 px-8 text-xs-center">
              <span className="badge text-bg-warning">Free Shipping - orders over $100</span>
              <h2 className="text-dark display-5 fw-bold mt-4">Free Shipping on <br /> orders over <span className="text-primary">$100</span></h2>
              <p className="lead">Free Shipping to First-Time Customers Only, After promotions and discounts are
                applied.
              </p>
              <a href="#!" className="btn btn-dark mt-3">Shop Now <i className="feather-icon icon-arrow-right ms-1"></i></a>
            </div>
          </div>
          <div style={{ background: "url(/images/banner/slider-1.webp)no-repeat", backgroundSize: "cover", borderRadius: ".5rem", backgroundPosition: "center" }}>
            <div className="ps-lg-12 py-lg-16 col-xxl-5 col-md-7 py-14 px-8 text-xs-center">
              <span className="badge text-bg-warning">Opening Sale Discount 50%</span>
              <h2 className="text-dark display-5 fw-bold mt-4">SuperMarket Daily <br /> Fresh Grocery </h2>
              <p className="lead">Introduced a new model for online grocery shopping
                and convenient home delivery.</p>
              <a href="#!" className="btn btn-dark mt-3">Shop Now <i className="feather-icon icon-arrow-right ms-1"></i></a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
