import React from 'react'
import { langContext } from '../../shared/Context/store';
import {TranslateAr} from '../../shared/languages/arabic'
import {TranslateEn} from '../../shared/languages/english'
import OwlCarousel from 'react-owl-carousel';
import 'owl.carousel/dist/assets/owl.carousel.css';
import 'owl.carousel/dist/assets/owl.theme.default.css';
import image1 from '../../assets/home/slider-home/smart-home.jpg'
import image2 from '../../assets/home/slider-home/smart-home1.png'
import image3 from '../../assets/home/slider-home/smart-home2.jpg'
// import image4 from '../../assets/home/slider-home/smart-home3.jpg'
import image5 from '../../assets/home/slider-home/network.jpeg'
// import image6 from '../../assets/home/slider-home/network (1).jpg'
import image7 from '../../assets/home/slider-home/network (2).jpg'
import image8 from '../../assets/home/slider-home/network (3).jpg'
import image9 from '../../assets/home/slider-home/vacuum (1).jpg'
import image10 from '../../assets/home/slider-home/vacuum (2).jpg'
import image11 from '../../assets/home/slider-home/vacuum (3).jpg'
import image12 from '../../assets/home/slider-home/vacuum (4).jpg'
import image13 from '../../assets/home/slider-home/cam (1).jpeg'
import image14 from '../../assets/home/slider-home/cam (2).jpeg'
// import image15 from '../../assets/home/slider-home/cam (3).jpeg'
import image16 from '../../assets/home/slider-home/cam (4).jpeg'
import image17 from '../../assets/home/slider-home/charge.jpg'
import image18 from '../../assets/home/slider-home/charge (1).jpeg'
import image19 from '../../assets/home/slider-home/charge (2).jpeg'
import Crumb from '../../components/crumb/Crumb';
import HeaderSection from '../../components/Header-Section';
// import image20 from '../../assets/home/slider-home/charge (3).jpg'
import aboutImage from '../../assets/home/about-image.png'
import Interested from '../../components/interested-section';

const About = () => {

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);

    return () => {
      clearTimeout(timeout)
    }
  }, [])

  let { isEng } = React.useContext(langContext);

  const options = {
    loop: true,
    autoplay: true,
    autoplayTimeout: 4000,
    autoplayHoverPause: true,
    animateIn: 'fadeIn',
    animateOut: 'fadeOut',
    nav: false,
    dots: true,
    responsiveClass: true,
    smartSpeed: 500,
    lazyLoad: true,
    dir: 'ltr',
    items: 1
  }

  const slides = [
    {
      id: 1,
      image: image1
    },
    {
      id: 2,
      image: image2
    },
    {
      id: 3,
      image: image3
    },
    // {
    //   id: 4,
    //   image: image4
    // },
    {
      id: 5,
      image: image5
    },
    // {
    //   id: 6,
    //   image: image6
    // },
    {
      id: 7,
      image: image7
    },
    {
      id: 8,
      image: image8
    },
    {
      id: 9,
      image: image9
    },
    {
      id: 10,
      image: image10
    },
    {
      id: 11,
      image: image11
    },
    {
      id: 12,
      image: image12
    },
    {
      id: 13,
      image: image13
    },
    {
      id: 14,
      image: image14
    },
    // {
    //   id: 15,
    //   image: image15
    // },
    {
      id: 16,
      image: image16
    },
    {
      id: 17,
      image: image17
    },
    {
      id: 18,
      image: image18
    },
    {
      id: 19,
      image: image19
    },
    // {
    //   id: 20,
    //   image: image20
    // },
  ]

  return (
    <>
      <HeaderSection image={aboutImage} />
      <section className="home-section pt-0" dir={isEng ? 'ltr' : 'rtl'}>
        <div className="container">
            <div className="row gx-0 gx-lg-4 d-flex justify-content-center align-items-center">
              <div className="col-lg-12 col-11">
                <Crumb
                  backEn='Home'
                  backAr='الرئيسيــة'
                  currentEn='About'
                  currentAr='من نحـن'
                />
              </div>
              <div className="col-lg-6 col-11">
                <div className="section-content">
                  <h2>
                    {isEng ? TranslateEn.aboutTitle : TranslateAr.aboutTitle}
                  </h2>
                  <p>
                    <span>
                      {isEng ? TranslateEn.aboutCaption1 : TranslateAr.aboutCaption1}
                    </span>
                    <span>
                      {isEng ? TranslateEn.aboutCaption2 : TranslateAr.aboutCaption2}
                    </span>
                  </p>
                </div>
              </div>
              <div className="col-lg-6 col-11">
                <OwlCarousel
                  className='owl-theme' 
                  {...options}
                >
                  {slides.map(({id, image}) => (
                    <img
                      key={id}
                      src={image}
                      alt="vector"
                      loading='lazy'
                    />
                  ))}
                  
                </OwlCarousel>
              </div>
            </div>
        </div>
      </section>
      <Interested />
    </>
  )
}

export default About