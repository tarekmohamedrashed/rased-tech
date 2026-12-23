import React from "react";
import { langContext } from "../../shared/Context/store";
import { TranslateAr } from "../../shared/languages/arabic";
import { TranslateEn } from "../../shared/languages/english";
import { BsArrowLeft, BsArrowRight } from "react-icons/bs";

import smartHome from "../../assets/home/smart-home/smart-home.jpg";
// import cam from '../../assets/home/cams/cam.jpeg'
import network from "../../assets/home/networking/network.jpg";
import vacuum from "../../assets/home/central-vacuum/vacuum.jpeg";
import charge from "../../assets/home/charge/charge.jpeg";

import Crumb from "../../components/crumb/Crumb";
import HeaderSection from "../../components/Header-Section";
import servicesImage from "../../assets/home/services-image.jpg";
import { Link } from "react-router-dom";
import "./index.scss";
import Interested from "../../components/interested-section";

const Services = () => {
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);
    $(".services").addClass("active");

    return () => {
      clearTimeout(timeout);
      $(".services").removeClass("active");
    };
  }, []);

  let { isEng } = React.useContext(langContext);

  const services = [
    // {
    //   id: 1,
    //   titleEn: 'Surveillance Cameras',
    //   titleAr: 'كاميرات المراقبة',
    //   captionEn: "Surveillance cameras are the perfect solution to ensure peace of mind for you and those around you, as they provide you with continuous monitoring of your home from anywhere in the world.",
    //   captionAr: 'كاميرات المراقبة هي الحل الأمثل لضمان راحة البال لك ولمن حولك، حيث توفر لك مراقبة مستمرة لمنزلك من أي مكان في العالم.',
    //   image: cam,
    //   link: 'smart-home'
    // },
    {
      id: 2,
      titleEn: "Smart Homes",
      titleAr: "المنازل الذكية",
      captionEn:
        "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
      captionAr:
        "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
      image: smartHome,
      link: "smart-home",
    },
    {
      id: 3,
      titleEn: "Networking",
      titleAr: "الشبكـات",
      captionEn:
        "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
      captionAr:
        "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
      image: network,
      link: "networking",
    },
    {
      id: 4,
      titleEn: "Central vacuums",
      titleAr: "المكانس المركزية",
      captionEn:
        "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
      captionAr:
        "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
      image: vacuum,
      link: "central-vacuum",
    },
    {
      id: 5,
      titleEn: "Charging Stations",
      titleAr: "محطات الشحن السريع",
      captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
      captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
      image: charge,
      link: "charge-station",
    },
  ];

  return (
    <>
      <HeaderSection image={servicesImage} />
      <section
        className="home-section services-page py-0"
        dir={isEng ? "ltr" : "rtl"}
      >
        <div className="container">
          <div className="row gx-0 gx-md-4 d-flex justify-content-center mb-0">
            <div className="col-lg-12 col-11">
              <Crumb
                backEn="Home"
                backAr="الرئيسيــة"
                currentEn="Services"
                currentAr="الخدمــات"
              />
            </div>
            <div className="col-lg-12 col-11">
              <div className="section-content">
                <h2>
                  {isEng
                    ? TranslateEn.servicesTitle
                    : TranslateAr.servicesTitle}
                </h2>
              </div>
            </div>
            <div className="col-lg-12 col-11">
              <div className="section-content">
                <p>
                  <span>
                    {isEng
                      ? TranslateEn.aboutCaption2
                      : TranslateAr.aboutCaption2}
                  </span>
                </p>
              </div>
            </div>
          </div>
          <div className="row d-flex justify-content-md-start justify-content-center align-items-center gx-0 gx-md-5 gy-md-4 gy-5">
            {services.map(
              ({ id, titleEn, titleAr, captionEn, captionAr, image, link }) => (
                <div key={id} className="col-lg-4 col-md-6 col-sm-11 col-10">
                  <div className="service-slide">
                    <img src={image} alt="service-item" loading="lazy" />
                    <div className="content-service">
                      <Link to={`../${link}`}>
                        <h4>{isEng ? titleEn : titleAr}</h4>
                      </Link>
                      <p title={isEng ? captionEn : captionAr}>
                        {isEng
                          ? captionEn.length > 100
                            ? `${captionEn.slice(0, 100)}...`
                            : captionEn
                          : captionAr.length > 100
                          ? `${captionAr.slice(0, 100)}...`
                          : captionAr}
                      </p>
                      <div className="section-content">
                        <Link to={`../${link}`} className="services-section">
                          {isEng ? (
                            <>
                              {" "}
                              Read More <BsArrowRight className="ms-1" />{" "}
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
                  </div>
                </div>
              )
            )}
          </div>
        </div>
        <div className="fixed-section mt-5"></div>
      </section>
      <Interested />
    </>
  );
};

export default Services;
