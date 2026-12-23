import React from 'react'
import smartHomeImage from '../../../assets/home/smart-home/smart-home5.jpg'
import '../index.scss'
import { TranslateEn } from '../../../shared/languages/english';
import { TranslateAr } from '../../../shared/languages/arabic';
import HeaderSection from '../../../components/Header-Section';
import Service from '../../../components/Services/Service';

const SmartHome = () => {

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);
    $('.services').addClass('active');

    return () => {
      clearTimeout(timeout)
      $('.services').removeClass('active');
    }
  }, [])

  return (
    <>
      <HeaderSection image={smartHomeImage} />
      <Service
        service= 'smart-home'
        currentEn= 'Smart Home'
        currentAr= 'المنـزل الذكـي'
        serviceTitleEn= {TranslateEn.smartHomeTitle}
        serviceTitleAr= {TranslateAr.smartHomeTitle}
        serviceCaption1En= {TranslateEn.smartHomeCaption1}
        serviceCaption1Ar= {TranslateAr.smartHomeCaption1}
        serviceCaption2En= {TranslateEn.smartHomeCaption2}
        serviceCaption2Ar= {TranslateAr.smartHomeCaption2}
        serviceCaption3En= {TranslateEn.smartHomeCaption3}
        serviceCaption3Ar= {TranslateAr.smartHomeCaption3}
        serviceContentLi1En= {TranslateEn.smartHomeCaption31}
        serviceContentLi1Ar= {TranslateAr.smartHomeCaption31}
        serviceContentLi2En= {TranslateEn.smartHomeCaption32}
        serviceContentLi2Ar= {TranslateAr.smartHomeCaption32}
        serviceContentLi3En= {TranslateEn.smartHomeCaption33}
        serviceContentLi3Ar= {TranslateAr.smartHomeCaption33}
        serviceContentLi4En= {TranslateEn.smartHomeCaption34}
        serviceContentLi4Ar= {TranslateAr.smartHomeCaption34}
        contInfoTitleEn= {TranslateEn.contInfoTitle}
        contInfoTitleAr= {TranslateAr.contInfoTitle}
        contInfoCaption1En= {TranslateEn.contInfoCaption1}
        contInfoCaption1Ar= {TranslateAr.contInfoCaption1}
        contInfoCaption2En= {TranslateEn.contInfoCaption2}
        contInfoCaption2Ar= {TranslateAr.contInfoCaption2}
        contInfoCaption3En= {TranslateEn.contInfoCaption3}
        contInfoCaption3Ar= {TranslateAr.contInfoCaption3}
        contInfoCaption4En= {TranslateEn.contInfoCaption4}
        contInfoCaption4Ar= {TranslateAr.contInfoCaption4}
        contInfoCaption5En= {TranslateEn.contInfoCaption5}
        contInfoCaption5Ar= {TranslateAr.contInfoCaption5}
      />
    </>
  )
}

export default SmartHome