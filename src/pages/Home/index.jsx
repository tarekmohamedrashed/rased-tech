import React from "react";
import slide1 from "../../assets/home/smart-home.jpg";
import slide2 from "../../assets/home/network.jpeg";
import slide3 from "../../assets/home/vacuum.jpeg";
import slide4 from "../../assets/home/charge.jpg";
import "./Home.scss";
import { FaBattleNet } from "react-icons/fa";
import { FaHouseLaptop } from "react-icons/fa6";
// import { LiaNetworkWiredSolid } from "react-icons/lia";
import { GiVacuumCleaner } from "react-icons/gi";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { FaChargingStation } from "react-icons/fa";
import { Link } from "react-router-dom";
import { TranslateAr } from "../../shared/languages/arabic";
import { TranslateEn } from "../../shared/languages/english";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
import { langContext } from "../../shared/Context/store";
import image1 from "../../assets/home/slider-home/smart-home.jpg";
import image2 from "../../assets/home/slider-home/smart-home1.png";
import image3 from "../../assets/home/slider-home/smart-home2.jpg";
// import image4 from '../../assets/home/slider-home/smart-home3.jpg'
import image5 from "../../assets/home/slider-home/network.jpeg";
// import image6 from '../../assets/home/slider-home/network (1).jpg'
import image7 from "../../assets/home/slider-home/network (2).jpg";
import image8 from "../../assets/home/slider-home/network (3).jpg";
import image9 from "../../assets/home/slider-home/vacuum (1).jpg";
import image10 from "../../assets/home/slider-home/vacuum (2).jpg";
import image11 from "../../assets/home/slider-home/vacuum (3).jpg";
import image12 from "../../assets/home/slider-home/vacuum (4).jpg";
import image13 from "../../assets/home/slider-home/cam (1).jpeg";
import image14 from "../../assets/home/slider-home/cam (2).jpeg";
// import image15 from '../../assets/home/slider-home/cam (3).jpeg'
import image16 from "../../assets/home/slider-home/cam (4).jpeg";
import image17 from "../../assets/home/slider-home/charge.jpg";
import image18 from "../../assets/home/slider-home/charge (1).jpeg";
import image19 from "../../assets/home/slider-home/charge (2).jpeg";
// import image20 from '../../assets/home/slider-home/charge (3).jpg'
// import service1 from '../../assets/home/service-home/cam.jpg'
// import service2 from '../../assets/home/service-home/cam (1).jpeg'
import service3 from "../../assets/home/service-home/smart-home.jpg";
// import service4 from "../../assets/home/service-home/smart-home (1).jpg";
import service5 from "../../assets/home/service-home/network.jpeg";
// import service6 from "../../assets/home/service-home/network (1).jpg";
// import service7 from "../../assets/home/service-home/vacuum.jpeg";
import service8 from "../../assets/home/service-home/vacuum (1).jpeg";
// import service9 from "../../assets/home/service-home/charge (1).jpeg";
import service10 from "../../assets/home/service-home/charge (2).jpeg";
import statement from "../../assets/home/statement.png";
// import ceo from '../../assets/home/title.png'
import $ from "jquery";
import Slider from "../../components/Home/Slider";
import Quotation from "../../components/quotation/intex";
// import { motion } from "framer-motion"

const Home = () => {
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);
    $(".home").addClass("active");

    return () => {
      clearTimeout(timeout);
      $(".home").removeClass("active");
    };
  }, []);

  $(window).scroll(function () {
    if ($(window).scrollTop() > 400) {
      $("#topBtn").addClass("d-flex");
      $("#topBtn").removeClass("d-none");
    } else {
      $("#topBtn").addClass("d-none");
      $("#topBtn").removeClass("d-flex");
    }
  });

  let { isEng } = React.useContext(langContext);

  const items = [
    {
      id: 1,
      titleEn: "Smart Homes",
      titleAr: "المنازل الذكية",
      captionEn:
        "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
      captionAr:
        "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
      image: `url(${slide1})`,
    },
    {
      id: 2,
      titleEn: "Networking",
      titleAr: "الشبكـات",
      captionEn:
        "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
      captionAr:
        "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
      image: `url(${slide2})`,
    },
    {
      id: 3,
      titleEn: "Central Vacuums",
      titleAr: "المكانس المركزية",
      captionEn:
        "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
      captionAr:
        "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
      image: `url(${slide3})`,
    },
    {
      id: 4,
      titleEn: "Charging Stations",
      titleAr: "محطـات الشحن السريـع",
      captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
      captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
      image: `url(${slide4})`,
    },
  ];

  const slideItems = [slide1, slide2, slide3, slide4];

  const optionsItems = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    animateIn: "fadeIn",
    animateOut: "fadeOut",
    nav: false,
    dots: false,
    responsiveClass: true,
    smartSpeed: 500,
    lazyLoad: true,
    dir: "ltr",
    items: 1,
  };

  const options = {
    loop: true,
    autoplay: true,
    autoplayHoverPause: true,
    animateIn: "fadeIn",
    animateOut: "fadeOut",
    nav: false,
    dots: true,
    responsiveClass: true,
    smartSpeed: 500,
    lazyLoad: true,
    dir: "ltr",
    slideBy: 1,
    responsive: {
      0: {
        items: 1,
        autoplayTimeout: 4000,
        margin: 0,
      },
      500: {
        items: 1,
        autoplayTimeout: 4000,
        margin: 0,
      },
      768: {
        items: 1,
        autoplayTimeout: 4000,
        margin: 0,
      },
      992: {
        items: 2,
        slideBy: 2,
        autoplayTimeout: 8000,
        margin: 20,
      },
      1200: {
        items: 3,
        slideBy: 3,
        autoplayTimeout: 8000,
        margin: 20,
      },
    },
  };

  const products = {
    // items: 6,
    responsiveClass: true,
    nav: false,
    dots: false,
    loop: true,
    autoplay: true,
    mouseDrag: true,
    touchDrag: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    animateIn: "fadeIn",
    animateOut: "fadeOut",
    smartSpeed: 1000,
    lazyLoad: true,
    dir: "ltr",
    responsive: {
      0: {
        items: 1,
      },
      400: {
        items: 2,
      },
      700: {
        items: 3,
      },
      900: {
        items: 4,
      },
      1000: {
        items: 5,
      },
      1200: {
        items: 6,
      },
    },
  };

  const sliderHome = [
    {
      id: 1,
      image: image1,
    },
    {
      id: 2,
      image: image2,
    },
    {
      id: 3,
      image: image3,
    },
    // {
    //   id: 4,
    //   image: image4
    // },
    {
      id: 5,
      image: image5,
    },
    // {
    //   id: 6,
    //   image: image6
    // },
    {
      id: 7,
      image: image7,
    },
    {
      id: 8,
      image: image8,
    },
    {
      id: 9,
      image: image9,
    },
    {
      id: 10,
      image: image10,
    },
    {
      id: 11,
      image: image11,
    },
    {
      id: 12,
      image: image12,
    },
    {
      id: 13,
      image: image13,
    },
    {
      id: 14,
      image: image14,
    },
    // {
    //   id: 15,
    //   image: image15
    // },
    {
      id: 16,
      image: image16,
    },
    {
      id: 17,
      image: image17,
    },
    {
      id: 18,
      image: image18,
    },
    {
      id: 19,
      image: image19,
    },
    // {
    //   id: 20,
    //   image: image20
    // },
  ];

  const serviceHome = [
    // {
    //   id: 1,
    //   titleEn: 'Surveillance Cameras',
    //   titleAr: 'كاميرات المراقبة',
    //   captionEn: "Surveillance cameras are the perfect solution to ensure peace of mind for you and those around you, as they provide you with continuous monitoring of your home from anywhere in the world.",
    //   captionAr: 'كاميرات المراقبة هي الحل الأمثل لضمان راحة البال لك ولمن حولك، حيث توفر لك مراقبة مستمرة لمنزلك من أي مكان في العالم.',
    //   image: service1,
    //   link: 'smart-home'
    // },
    // {
    //   id: 2,
    //   titleEn: 'Surveillance Cameras',
    //   titleAr: 'كاميرات المراقبة',
    //   captionEn: "Surveillance cameras are the perfect solution to ensure peace of mind for you and those around you, as they provide you with continuous monitoring of your home from anywhere in the world.",
    //   captionAr: 'كاميرات المراقبة هي الحل الأمثل لضمان راحة البال لك ولمن حولك، حيث توفر لك مراقبة مستمرة لمنزلك من أي مكان في العالم.',
    //   image: service2,
    //   link: 'smart-home'
    // },
    {
      id: 3,
      titleEn: "Smart Homes",
      titleAr: "المنازل الذكية",
      captionEn:
        "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
      captionAr:
        "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
      image: service3,
      link: "smart-home",
    },
    // {
    //   id: 4,
    //   titleEn: "Smart Homes",
    //   titleAr: "المنازل الذكية",
    //   captionEn:
    //     "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
    //   captionAr:
    //     "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
    //   image: service4,
    //   link: "smart-home",
    // },
    {
      id: 5,
      titleEn: "Networking",
      titleAr: "الشبكـات",
      captionEn:
        "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
      captionAr:
        "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
      image: service5,
      link: "networking",
    },
    // {
    //   id: 6,
    //   titleEn: "Networking",
    //   titleAr: "الشبكـات",
    //   captionEn:
    //     "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
    //   captionAr:
    //     "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
    //   image: service6,
    //   link: "networking",
    // },
    // {
    //   id: 7,
    //   titleEn: "Central vacuums",
    //   titleAr: "المكانس المركزية",
    //   captionEn:
    //     "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
    //   captionAr:
    //     "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
    //   image: service7,
    //   link: "central-vacuum",
    // },
    {
      id: 8,
      titleEn: "Central vacuums",
      titleAr: "المكانس المركزية",
      captionEn:
        "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
      captionAr:
        "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
      image: service8,
      link: "central-vacuum",
    },
    // {
    //   id: 9,
    //   titleEn: "Charging Stations",
    //   titleAr: "محطات الشحن السريع",
    //   captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
    //   captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
    //   image: service9,
    //   link: "charge-station",
    // },
    {
      id: 10,
      titleEn: "Charging Stations",
      titleAr: "محطات الشحن السريع",
      captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
      captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
      image: service10,
      link: "charge-station",
    },
  ];

  return (
    <div dir={isEng ? "ltr" : "rtl"}>
      {/* header */}
      <header>
        <div
          id="carouselExampleFade"
          className="carousel slide carousel-fade"
          data-bs-ride="carousel"
        >
          <div className="carousel-inner">
            {items.map(
              ({ id, titleEn, titleAr, captionEn, captionAr, image }) => (
                <div
                  key={id}
                  className={`carousel-item ${id === 1 ? "active" : ""}`}
                  style={{ backgroundImage: image }}
                  data-bs-pause={false}
                  data-bs-interval="6000"
                >
                  <div className="caption">
                    <h1>{isEng ? titleEn : titleAr}</h1>
                    <p>{isEng ? captionEn : captionAr}</p>
                  </div>
                </div>
              )
            )}
          </div>
          <div className="carousel-indicators">
            <FaHouseLaptop
              title={isEng ? items[0].titleEn : items[0].titleAr}
              data-bs-target="#carouselExampleFade"
              data-bs-slide-to="0"
              className="active"
              aria-current="true"
              aria-label="Slide 1"
            />
            <FaBattleNet
              title={isEng ? items[1].titleEn : items[1].titleAr}
              data-bs-target="#carouselExampleFade"
              data-bs-slide-to="1"
              aria-label="Slide 2"
            />
            <GiVacuumCleaner
              title={isEng ? items[2].titleEn : items[2].titleAr}
              data-bs-target="#carouselExampleFade"
              data-bs-slide-to="2"
              aria-label="Slide 3"
            />
            <FaChargingStation
              title={isEng ? items[3].titleEn : items[3].titleAr}
              data-bs-target="#carouselExampleFade"
              data-bs-slide-to="3"
              aria-label="Slide 4"
            />
          </div>
        </div>
      </header>
      <section>
        <div className="carousel-indicators-foot">
          {items.map(({ id, titleEn, titleAr }) => (
            <div
              key={id}
              className={`item ${!isEng ? "ar" : ""}`}
              title={isEng ? items[id - 1].titleEn : items[id - 1].titleAr}
              data-bs-target="#carouselExampleFade"
              data-bs-slide-to={id - 1}
              aria-current={id === 1 && true}
              aria-label={`Slide ${id}`}
            >
              <h6>{isEng ? titleEn : titleAr}</h6>
            </div>
          ))}
        </div>
      </section>

      {/* statement */}
      <section className="home-section">
        <div className="container mt-4">
          <div className="row gx-0 gx-lg-4 gy-lg-0 gy-4 d-flex justify-content-center align-items-center">
            <div className="col-lg-6 col-11">
              <div className="section-content">
                <h2>
                  {isEng
                    ? TranslateEn.statementTitle
                    : TranslateAr.statementTitle}
                  <span>{isEng ? "Rased Tech" : "راصـد تِـك"}</span>
                </h2>
                <p>
                  <span>
                    {isEng
                      ? TranslateEn.aboutCaption1
                      : TranslateAr.aboutCaption1}
                  </span>
                </p>
                {/* {isEng ? (
                  <>
                    <img src={statement} loading="lazy" alt="ceo-statement" />
                  </>
                ) : (
                  <h5>م. عبدالرحمـن المحسـن</h5>
                )}
                <h6>{isEng ? "Chief Executive officer" : "الرئيس التنفيذي"}</h6> */}
              </div>
            </div>
            <div className="col-lg-6 col-11">
              <OwlCarousel className="owl-theme" {...optionsItems}>
                {slideItems.map((el, i) => (
                  <img key={i} src={el} alt="vector" loading="lazy" />
                ))}
              </OwlCarousel>
            </div>
          </div>
        </div>
      </section>

      {/* services */}
      <section
        className="home-section py-5"
        style={{ backgroundColor: "var(--main-color)" }}
      >
        <div className="container">
          <div className="row gx-md-4 gx-0 gy-md-0 gy-5 d-flex justify-content-center align-items-center">
            <div className="col-lg-3 col-md-4 col-11">
              <div className="section-content">
                <h2 style={{ color: "var(--white-color)" }}>
                  {isEng
                    ? TranslateEn.servicesTitle
                    : TranslateAr.servicesTitle}
                </h2>
                <p
                  style={{
                    color: "var(--white-color)",
                    opacity: "0.4",
                    width: "100%",
                    fontSize: "1rem",
                    fontWeight: "400",
                    minHeight: "150px",
                  }}
                >
                  {isEng
                    ? TranslateEn.servicesCaption
                    : TranslateAr.servicesCaption}
                </p>
                <Link
                  to="../services"
                  className="special-link services-section"
                >
                  {isEng ? (
                    <>
                      {" "}
                      All Services <BsArrowRight className="ms-1" />{" "}
                    </>
                  ) : (
                    <>
                      {" "}
                      المزيـد <BsArrowLeft className="me-1" />
                    </>
                  )}
                </Link>
              </div>
            </div>
            <div className="col-lg-9 col-md-8 col-sm-11 col-10">
              {isEng ? (
                <OwlCarousel
                  className={`owl-theme services-section`}
                  {...options}
                >
                  {serviceHome.map(
                    ({ id, image, titleEn, captionEn, link }) => (
                      <div
                        key={id}
                        className="service-slide shadow"
                        dir={"ltr"}
                      >
                        <img src={image} alt="service-item" loading="lazy" />
                        <Link to={`../${link}`} className="content-service">
                          <h4>{titleEn}</h4>
                          <p title={captionEn}>
                            {captionEn.length > 100
                              ? `${captionEn.slice(0, 100)}...`
                              : captionEn}
                          </p>
                        </Link>
                      </div>
                    )
                  )}
                </OwlCarousel>
              ) : (
                <Slider />
              )}
            </div>
          </div>
        </div>
      </section>

      {/* products */}
      <section className="home-section py-5">
        <div className="container">
          <div className="row d-flex justify-content-center">
            <div className="col-lg-12 col-11">
              <div className="section-content mb-5">
                <h2>
                  {isEng
                    ? TranslateEn.productsTitle
                    : TranslateAr.productsTitle}
                </h2>
              </div>
            </div>
          </div>
          <OwlCarousel className="slider-products owl-carousel" {...products}>
            {sliderHome.map(({ id, image }) => (
              <div key={id} className="text-center">
                <img
                  src={image}
                  loading="lazy"
                  alt="image"
                  className="w-75 mx-auto"
                />
              </div>
            ))}
          </OwlCarousel>
          <div className="section-content mt-5 pt-3 text-center">
            <Link className="special-link" to="../products">
              {isEng ? (
                <>
                  {" "}
                  All Products <BsArrowRight className="ms-1" />{" "}
                </>
              ) : (
                <>
                  {" "}
                  المزيـد <BsArrowLeft className="me-1" />
                </>
              )}
            </Link>
          </div>
        </div>
      </section>

      {/* Quotation */}
      {/* <div className="home-section quotation-section">
        <div className="container h-100">
          <div className="quotation-content">
            <h2>
              {isEng
                ? "Just dream and we will make your dream come true With the best quality and lowest price."
                : "فقط احلم وعلينا تحقيق حلمك بأفضل جودة وأقل سعر."}
            </h2>
            <p>
              {isEng
                ? "You have any questions or want to request one of our services, contact us."
                : "لديك أي استفسار أو تريد طلب احدى خدماتنـا قم بالتواصل معنا."}
            </p>
            <div className="section-content">
              <Link className="special-link" to="../contact">
                {isEng ? (
                  <>
                    {" "}
                    Contact Now <BsArrowRight className="ms-1" />{" "}
                  </>
                ) : (
                  <>
                    {" "}
                    تواصـل الآن <BsArrowLeft className="me-1" />
                  </>
                )}
              </Link>
            </div>
          </div>
        </div>
      </div> */}

      <Quotation />
    </div>
  );
};

export default Home;
