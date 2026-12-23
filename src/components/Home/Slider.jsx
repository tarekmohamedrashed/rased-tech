import React from "react";
import { Link } from "react-router-dom";
import OwlCarousel from "react-owl-carousel";
import "owl.carousel/dist/assets/owl.carousel.css";
import "owl.carousel/dist/assets/owl.theme.default.css";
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

const Slider = () => {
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
    <OwlCarousel className={`owl-theme services-section`} {...options}>
      {serviceHome.map(({ id, image, titleAr, captionAr, link }) => (
        <div key={id} className="service-slide shadow" dir={"rtl"}>
          <img src={image} alt="service-item" loading="lazy" />
          <Link to={`../${link}`} className="content-service">
            <h4>{titleAr}</h4>
            <p title={captionAr}>
              {captionAr.length > 100
                ? `${captionAr.slice(0, 100)}...`
                : captionAr}
            </p>
          </Link>
        </div>
      ))}
    </OwlCarousel>
  );
};

export default Slider;
