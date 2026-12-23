import React from "react";
import imgLogo from "../../assets/logo-removebg-preview-1.png";
import imgLogo2 from "../../assets/download.png";
import { NavLink } from "react-router-dom";
import "./Navbar.scss";
import $ from "jquery";
import { FaGlobe } from "react-icons/fa";
import { langContext } from "../../shared/Context/store";

export default function Navbar() {
  const [isActive, setActive] = React.useState(false);

  const handelClick = () => {
    setActive(!isActive);
  };

  const closeNavbar = () => {
    if (isActive === true && $("body, html").width() < 992) {
      setActive(!isActive);
      $(".navbar .navbar-toggler").attr("aria-expanded", "false");
      $(".navbar .collapse").removeClass("show");
    }
  };

  let { isEng, changeLang } = React.useContext(langContext);

  const totalLinks = [
    {
      path: "home",
      class: "home",
      nameEn: "Home",
      nameAr: "الرئيسية",
    },
    {
      path: "about",
      class: "about",
      nameEn: "About Us",
      nameAr: "من نحـن",
    },
    {
      path: "services",
      class: "services",
      nameEn: "Services",
      nameAr: "الخدمــات",
    },
    {
      path: "products",
      class: "products",
      nameEn: "Products",
      nameAr: "المنتجــات",
    },
    {
      path: "career",
      class: "career",
      nameEn: "Career",
      nameAr: "الوظائـف",
    },
    {
      path: "contact",
      class: "contact",
      nameEn: "Contact Us",
      nameAr: "تواصل معنـا",
    },
  ];

  // when scroll event...
  const [isScroll, setIsScroll] = React.useState(false);

  $(window).scroll(function () {
    if ($(window).scrollTop() > 200) {
      $(".navbar").addClass("second-nav");
      setIsScroll(true);
    } else {
      $(".navbar").removeClass("second-nav");
      setIsScroll(false);
    }
  });

  React.useEffect(() => {
    $(".language").css("font-family", "'Noto Kufi Arabic', sans-serif");
  }, []);

  const changeFont = () => {
    if (!isEng) {
      $("body").css("font-family", "'Roboto', sans-serif");
      $(".language").css("font-family", "'Noto Kufi Arabic', sans-serif");
    } else {
      $("body").css("font-family", "'Noto Kufi Arabic', sans-serif");
      $(".language").css("font-family", "'Roboto', sans-serif");
    }
  };

  return (
    <nav
      id="navbar"
      className="navbar navbar-expand-lg nav-total py-0"
      dir={isEng ? "ltr" : "rtl"}
    >
      <div className="container">
        <NavLink
          to="./"
          onClick={closeNavbar}
          className={`navbar-brand ${isScroll ? "isScroll" : ""}`}
        >
          <img
            src={isScroll ? imgLogo2 : imgLogo}
            loading="lazy"
            alt="Rased logo"
          />
        </NavLink>

        <button
          className={`navbar-toggler ${isActive ? "convert" : ""}`}
          onClick={handelClick}
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        ></button>

        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul
            className={`navbar-nav ${
              isEng ? "me-auto" : "ms-auto"
            } mb-2 mb-lg-0 ${
              isEng ? "ms-0 ms-lg-3" : "me-0 me-lg-3"
            } py-2 py-lg-0`}
          >
            {totalLinks.map((link, i) => (
              <li key={i} className="nav-item">
                <NavLink
                  to={`${link.path}`}
                  onClick={closeNavbar}
                  className={`nav-link ${link.class}`}
                  aria-current="page"
                >
                  {isEng ? link.nameEn : link.nameAr}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="d-flex justify-content-center align-items-center my-3 my-lg-0">
            <div className="custome d-flex justify-content-center align-items-center">
              <div
                className="language"
                onClick={() => {
                  changeLang();
                  closeNavbar();
                  changeFont();
                }}
              >
                <FaGlobe />
                <button>{isEng ? "العـربـيــة" : "English"}</button>
                {/* <button>{isEng ? 'Ar' : 'En'}</button> */}
              </div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
}
