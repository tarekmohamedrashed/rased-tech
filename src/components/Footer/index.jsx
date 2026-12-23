import React from 'react'
import { NavLink } from 'react-router-dom'
import { langContext } from '../../shared/Context/store';
import './Footer.scss'
import imgLogo from '../../assets/download.png';
import { FaMobileScreen } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { FaMapMarkerAlt
  // , FaHeart 
} from "react-icons/fa";
import { TranslateEn } from '../../shared/languages/english';
import { TranslateAr } from '../../shared/languages/arabic';
import { FaLinkedinIn } from "react-icons/fa";
import { TbBrandInstagram } from "react-icons/tb";

const Footer = () => {

  let { isEng } = React.useContext(langContext);
  
  const totalLinks = [
    {
        path: 'home',
        class: 'home',
        nameEn: 'Home',
        nameAr: 'الرئيسية'
    },
    {
        path: 'about',
        class: 'about',
        nameEn: 'About Us',
        nameAr: 'من نحـن'
    },
    {
        path: 'services',
        class: 'services',
        nameEn: 'Services',
        nameAr: 'الخدمــات'
    },
    {
        path: 'products',
        class: 'products',
        nameEn: 'Products',
        nameAr: 'المنتجــات'
    },
    {
        path: 'career',
        class: 'career',
        nameEn: 'Career',
        nameAr: 'الوظائـف'
    },
    {
        path: 'contact',
        class: 'contact',
        nameEn: 'Contact Us',
        nameAr: 'تواصل معنـا'
    },
  ]

  return (
    <footer id='footer' className='footer' dir={isEng ? 'ltr' : 'rtl'}>
        <div className="container">
            <div className="row d-flex justify-content-lg-start justify-content-center gy-4 gy-lg-0 gx-lg-5 gx-0">
                <div className="col-lg-5 col-11">
                  <div className="cont-logo">
                    <img src={imgLogo} loading='lazy' alt="rased-logo" />
                    <p>
                      {isEng ? TranslateEn.footerCaption : TranslateAr.footerCaption}
                    </p>
                  </div>
                </div>
                <div className="col-lg-7 col-11">
                  <div className="row flex-md-row flex-column-reverse d-flex justify-content-md-start justify-content-center gy-5 gy-md-0 gx-md-5 gx-0">
                    <div className="col-md-6">
                      <div className="navigate">
                        <h5>{isEng ? TranslateEn.contact : TranslateAr.contact}</h5>
                        <div className="list-navigation contact">
                          <li>
                            <span>
                              <FaMapMarkerAlt />
                            </span>
                            <p>{isEng ? `Prince Mohammad bin Abdulaziz street, Al-Madina Al-Monawara, Kingdom of Saudi Arabia` : `شارع الامير محمد بن عبدالعزيز - المملكة العربية السعودية - المدينة المنورة`}</p>
                          </li>
                          <a href="tel:+966555637032" target="_blank" rel="noopener noreferrer">
                            <FaMobileScreen />
                            <span>{isEng ? '+966555637032' : '966555637032+'}</span>
                          </a>
                          <a href="info@rasedtech.com.sa" target="_blank" rel="noopener noreferrer">
                            <FiMail />
                            <span>info@rasedtech.com.sa</span>
                          </a>
                        </div>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="navigate">
                        <h5>{isEng ? TranslateEn.navigation : TranslateAr.navigation}</h5>
                        <div className="list-navigation">
                          {totalLinks.map((link, i) => (
                            <NavLink key={i} to={`${link.path}`} className={`nav-link ${link.class}`}>{isEng ? link.nameEn : link.nameAr}</NavLink>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
            </div>
            
          <div style={{width: '100%' , height: '1px' , backgroundColor: 'rgba(255, 255, 255, 0.6)' , marginBlock: '1.5rem'}}></div>
          <div className="row d-flex justify-content-center align-items-center gx-sm-4 gx-0 gy-3 gy-sm-4">
            <div className="col-md-8 col-sm-9 col-11">
              <h6 className=' mb-sm-0 mb-2' style={{color: 'rgba(255, 255, 255, 0.6)'}}>
                {isEng ? 'Copyright © 2024' : 'حقوق الطبع والنشر 2024 ©'} {isEng ? 'Rased Tech' : 'راصد تِـك'} 
                {/* <a href='https://personal-portfolio-website-six-mauve.vercel.app' target='_blank'>{isEng ? 'Rashed' : 'راشــد'}</a> <FaHeart color='var(--second-color)' />.  */}
                {' '}{isEng ? 'All rights reserved' : 'جميع الحقوق محفوظـة'}
              </h6>
            </div>
            <div className="col-md-4 col-sm-3 col-11">
              <div className="social-media justify-content-center justify-content-sm-end">
                <a href='https://www.linkedin.com/company/rased-tech/' target='_blank'>
                  <FaLinkedinIn />
                </a>
                <a href='https://www.instagram.com/rasedtech?igsh=bm5hY3Y0ZTFwdWt4&utm_source=qr' target='_blank'>
                  <TbBrandInstagram />
                </a>
              </div>
            </div>
          </div>
        </div>
    </footer>
  )
}

export default Footer