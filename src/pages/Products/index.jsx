import React from "react";
import { langContext } from "../../shared/Context/store";
import { TranslateAr } from "../../shared/languages/arabic";
import { TranslateEn } from "../../shared/languages/english";

// import smartHome from '../../assets/home/smart-home/smart-home.jpg'
// import network from '../../assets/home/networking/network.jpg'
// import vacuum from '../../assets/home/central-vacuum/vacuum.jpeg'
// import charge from '../../assets/home/charge/charge.jpeg'

import image1 from "../../assets/home/smart-home/smart-home2.jpg";
import image2 from "../../assets/home/smart-home/smart-home5.jpg";
import image3 from "../../assets/home/cams/cam (3).jpg";
import image4 from "../../assets/home/cams/cam (4).jpg";
import image5 from "../../assets/home/cams/cam1.jpg";
import image6 from "../../assets/home/cams/cam2.jpg";
import image7 from "../../assets/home/networking/network2.jpg";
import image8 from "../../assets/home/networking/network5.jpg";
import image9 from "../../assets/home/networking/network6.jpg";
import image10 from "../../assets/home/networking/network7.jpg";
import image11 from "../../assets/home/networking/network8.jpg";
import image12 from "../../assets/home/networking/network9.jpg";
import image13 from "../../assets/home/central-vacuum/vacuum.jpeg";
import image14 from "../../assets/home/central-vacuum/vacuum2.jpeg";
import image15 from "../../assets/home/central-vacuum/vacuum3.jpg";
import image16 from "../../assets/home/central-vacuum/vacuum4.jpg";
import image17 from "../../assets/home/central-vacuum/vacuum6.jpg";
import image18 from "../../assets/home/central-vacuum/vacuum7.jpg";
import image19 from "../../assets/home/charge/charge (1).jpeg";
import image20 from "../../assets/home/charge/charge (2).jpeg";
import image21 from "../../assets/home/charge/charge (3).jpg";
import image22 from "../../assets/home/charge/charge2.jpeg";
import image23 from "../../assets/home/charge/charge.jpg";
import image24 from "../../assets/home/charge/charge3.jpeg";

import Crumb from "../../components/crumb/Crumb";
import HeaderSection from "../../components/Header-Section";
import productsImage from "../../assets/home/cams/cam.jpeg";
import "../Services/index.scss";
import "./index.scss";
import Interested from "../../components/interested-section";
import Card from "../../components/Products/Card";

const Products = () => {
  React.useEffect(() => {
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);
    $(".products").addClass("active");

    return () => {
      clearTimeout(timeout);
      $(".products").removeClass("active");
    };
  }, []);

  let { isEng } = React.useContext(langContext);

  const services = [
    {
      id: 1,
      isSale: true,
      titleEn: "Smart Homes",
      titleAr: "المنازل الذكية",
      captionEn:
        "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
      captionAr:
        "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
      image: image1,
    },
    {
      id: 2,
      isSale: false,
      titleEn: "Smart Homes",
      titleAr: "المنازل الذكية",
      captionEn:
        "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
      captionAr:
        "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
      image: image2,
    },
    {
      id: 3,
      isSale: false,
      titleEn: "Smart Homes",
      titleAr: "المنازل الذكية",
      captionEn:
        "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
      captionAr:
        "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
      image: image3,
    },
    {
      id: 4,
      isSale: true,
      titleEn: "Smart Homes",
      titleAr: "المنازل الذكية",
      captionEn:
        "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
      captionAr:
        "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
      image: image4,
    },
    {
      id: 5,
      isSale: true,
      titleEn: "Smart Homes",
      titleAr: "المنازل الذكية",
      captionEn:
        "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
      captionAr:
        "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
      image: image5,
    },
    {
      id: 6,
      isSale: false,
      titleEn: "Smart Homes",
      titleAr: "المنازل الذكية",
      captionEn:
        "Enjoy a smart home and remote control by automating all devices related to lighting, curtains, air conditioning, audio systems, and others, by adding multiple scenarios that suit your needs.",
      captionAr:
        "تمتع بمنزل ذكي وتحكم عن بعد من خلال أتمتة كافة الأجهزة الخاصة بالإضاءة والستائر والتكييف والأنظمة الصوتية وغيرها بإضافة سيناريوهات متعددة تتناسب مع احتياجاتك",
      image: image6,
    },
    {
      id: 7,
      isSale: false,
      titleEn: "Networking",
      titleAr: "الشبكـات",
      captionEn:
        "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
      captionAr:
        "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
      image: image7,
    },
    {
      id: 8,
      isSale: false,
      titleEn: "Networking",
      titleAr: "الشبكـات",
      captionEn:
        "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
      captionAr:
        "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
      image: image8,
    },
    {
      id: 9,
      isSale: true,
      titleEn: "Networking",
      titleAr: "الشبكـات",
      captionEn:
        "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
      captionAr:
        "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
      image: image9,
    },
    {
      id: 10,
      isSale: true,
      titleEn: "Networking",
      titleAr: "الشبكـات",
      captionEn:
        "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
      captionAr:
        "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
      image: image10,
    },
    {
      id: 11,
      isSale: true,
      titleEn: "Networking",
      titleAr: "الشبكـات",
      captionEn:
        "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
      captionAr:
        "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
      image: image11,
    },
    {
      id: 12,
      isSale: false,
      titleEn: "Networking",
      titleAr: "الشبكـات",
      captionEn:
        "With our networking products, you'll be able to build a robust, secure network that meets all your needs and supports your development goals.",
      captionAr:
        "مع منتجاتنا الشبكية، ستتمكن من بناء شبكة قوية وآمنة تلبي جميع احتياجاتك وتدعم أهدافك التطويرية.",
      image: image12,
    },
    {
      id: 13,
      isSale: true,
      titleEn: "Central vacuums",
      titleAr: "المكانس المركزية",
      captionEn:
        "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
      captionAr:
        "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
      image: image13,
    },
    {
      id: 14,
      isSale: false,
      titleEn: "Central vacuums",
      titleAr: "المكانس المركزية",
      captionEn:
        "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
      captionAr:
        "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
      image: image14,
    },
    {
      id: 15,
      isSale: true,
      titleEn: "Central vacuums",
      titleAr: "المكانس المركزية",
      captionEn:
        "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
      captionAr:
        "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
      image: image15,
    },
    {
      id: 16,
      isSale: false,
      titleEn: "Central vacuums",
      titleAr: "المكانس المركزية",
      captionEn:
        "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
      captionAr:
        "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
      image: image16,
    },
    {
      id: 17,
      isSale: true,
      titleEn: "Central vacuums",
      titleAr: "المكانس المركزية",
      captionEn:
        "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
      captionAr:
        "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
      image: image17,
    },
    {
      id: 18,
      isSale: false,
      titleEn: "Central vacuums",
      titleAr: "المكانس المركزية",
      captionEn:
        "Keeping your home or facility clean and healthy is an important part of the quality of your life and work, and our system with multiple cleaning technology is compatible with all facilities.",
      captionAr:
        "إن إبقاء بيتك أو منشأتك نظيفة وصحية جزء هام من جودة حياتك وعملك ونظامنا بتقنية التنظيف المتعدد يتلاءم مع كافة المنشآت",
      image: image18,
    },
    {
      id: 19,
      isSale: false,
      titleEn: "Charging Stations",
      titleAr: "محطات الشحن السريع",
      captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
      captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
      image: image19,
    },
    {
      id: 20,
      isSale: false,
      titleEn: "Charging Stations",
      titleAr: "محطات الشحن السريع",
      captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
      captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
      image: image20,
    },
    {
      id: 21,
      isSale: true,
      titleEn: "Charging Stations",
      titleAr: "محطات الشحن السريع",
      captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
      captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
      image: image21,
    },
    {
      id: 22,
      isSale: true,
      titleEn: "Charging Stations",
      titleAr: "محطات الشحن السريع",
      captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
      captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
      image: image22,
    },
    {
      id: 23,
      isSale: false,
      titleEn: "Charging Stations",
      titleAr: "محطات الشحن السريع",
      captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
      captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
      image: image23,
    },
    {
      id: 24,
      isSale: true,
      titleEn: "Charging Stations",
      titleAr: "محطات الشحن السريع",
      captionEn: `With fast car charging stations, you'll be able to charge your electric car in just minutes, giving you the freedom to move around without having to wait for hours.`,
      captionAr: `مع محطات شحن السيارات السريعة، ستتمكن من شحن سيارتك الكهربائية في دقائق معدودة، مما يمنحك حرية التنقل دون الحاجة إلى الانتظار لساعات.`,
      image: image24,
    },
  ];

  return (
    <>
      <HeaderSection image={productsImage} />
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
                currentEn="Products"
                currentAr="المنتجـات"
              />
            </div>
            <div className="col-lg-12 col-11">
              <div className="section-content">
                <h2>
                  {isEng
                    ? TranslateEn.productsTitle
                    : TranslateAr.productsTitle}
                </h2>
              </div>
            </div>
            <div className="col-lg-12 col-11">
              <div className="section-content">
                <p>
                  <span>
                    {isEng
                      ? TranslateEn.productsCaption1
                      : TranslateAr.productsCaption1}
                  </span>
                  <span>
                    {isEng
                      ? TranslateEn.productsCaption2
                      : TranslateAr.productsCaption2}
                  </span>
                </p>
              </div>
            </div>
          </div>
          <ul
            className="nav nav-pills justify-content-center"
            id="pills-tab"
            role="tablist"
          >
            <li className="nav-item" role="presentation">
              <button
                className="nav-link active"
                id="pills-all-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-all"
                type="button"
                role="tab"
                aria-controls="pills-all"
                aria-selected="true"
              >
                {isEng ? "All" : "الكل"}
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className="nav-link"
                id="pills-smart-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-smart"
                type="button"
                role="tab"
                aria-controls="pills-smart"
                aria-selected="false"
              >
                {isEng ? "Smart Homes" : "المنازل الذكية"}
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className="nav-link"
                id="pills-network-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-network"
                type="button"
                role="tab"
                aria-controls="pills-network"
                aria-selected="false"
              >
                {isEng ? "Network" : "الشبكات"}
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className="nav-link"
                id="pills-vacuum-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-vacuum"
                type="button"
                role="tab"
                aria-controls="pills-vacuum"
                aria-selected="false"
              >
                {isEng ? "Central Vacuums" : "المكانس المركزية"}
              </button>
            </li>
            <li className="nav-item" role="presentation">
              <button
                className="nav-link"
                id="pills-charge-tab"
                data-bs-toggle="pill"
                data-bs-target="#pills-charge"
                type="button"
                role="tab"
                aria-controls="pills-charge"
                aria-selected="false"
              >
                {isEng ? "Charge Stations" : "محطات الشحن السريع"}
              </button>
            </li>
          </ul>

          <div className="tab-content my-5" id="pills-tabContent">
            <div
              className="tab-pane fade show active"
              id="pills-all"
              role="tabpanel"
              aria-labelledby="pills-all-tab"
              tabIndex="0"
            >
              <div className="row d-flex justify-content-center justify-content-lg-start align-items-center gx-0 gx-md-5 gy-md-4 gy-5">
                {services.map((service) => (
                  <Card
                    key={service.id}
                    image={service.image}
                    titleEn={service.titleEn}
                    titleAr={service.titleAr}
                    captionEn={service.captionEn}
                    captionAr={service.captionAr}
                    isSale={service.isSale}
                  />
                ))}
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="pills-smart"
              role="tabpanel"
              aria-labelledby="pills-smart-tab"
              tabIndex="0"
            >
              <div className="row d-flex justify-content-center justify-content-lg-start align-items-center gx-0 gx-md-5 gy-md-4 gy-5">
                {services.slice(0, 6).map((service) => (
                  <Card
                    key={service.id}
                    image={service.image}
                    titleEn={service.titleEn}
                    titleAr={service.titleAr}
                    captionEn={service.captionEn}
                    captionAr={service.captionAr}
                    isSale={service.isSale}
                  />
                ))}
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="pills-network"
              role="tabpanel"
              aria-labelledby="pills-network-tab"
              tabIndex="0"
            >
              <div className="row d-flex justify-content-center justify-content-lg-start align-items-center gx-0 gx-md-5 gy-md-4 gy-5">
                {services.slice(6, 12).map((service) => (
                  <Card
                    key={service.id}
                    image={service.image}
                    titleEn={service.titleEn}
                    titleAr={service.titleAr}
                    captionEn={service.captionEn}
                    captionAr={service.captionAr}
                    isSale={service.isSale}
                  />
                ))}
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="pills-vacuum"
              role="tabpanel"
              aria-labelledby="pills-vacuum-tab"
              tabIndex="0"
            >
              <div className="row d-flex justify-content-center justify-content-lg-start align-items-center gx-0 gx-md-5 gy-md-4 gy-5">
                {services.slice(12, 18).map((service) => (
                  <Card
                    key={service.id}
                    image={service.image}
                    titleEn={service.titleEn}
                    titleAr={service.titleAr}
                    captionEn={service.captionEn}
                    captionAr={service.captionAr}
                    isSale={service.isSale}
                  />
                ))}
              </div>
            </div>
            <div
              className="tab-pane fade"
              id="pills-charge"
              role="tabpanel"
              aria-labelledby="pills-charge-tab"
              tabIndex="0"
            >
              <div className="row d-flex justify-content-center justify-content-lg-start align-items-center gx-0 gx-md-5 gy-md-4 gy-5">
                {services.slice(18, 24).map((service) => (
                  <Card
                    key={service.id}
                    image={service.image}
                    titleEn={service.titleEn}
                    titleAr={service.titleAr}
                    captionEn={service.captionEn}
                    captionAr={service.captionAr}
                    isSale={service.isSale}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
      <Interested />
    </>
  );
};

export default Products;
