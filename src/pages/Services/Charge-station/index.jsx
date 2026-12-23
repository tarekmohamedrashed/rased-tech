import React from 'react'
import chargeImage from '../../../assets/home/charge/charge1.jpg'
import '../index.scss'
import { TranslateEn } from '../../../shared/languages/english';
import { TranslateAr } from '../../../shared/languages/arabic';
import HeaderSection from '../../../components/Header-Section';
import Service from '../../../components/Services/Service';

const Charge = () => {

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
      <HeaderSection image={chargeImage} />
      <Service
        service= 'charge'
        currentEn= 'Charge Station'
        currentAr= 'محطات الشحن السريع'
        serviceTitleEn= {TranslateEn.chargeTitle}
        serviceTitleAr= {TranslateAr.chargeTitle}
        serviceCaption1En= {TranslateEn.chargeCaption1}
        serviceCaption1Ar= {TranslateAr.chargeCaption1}
        serviceCaption2En= {TranslateEn.chargeCaption2}
        serviceCaption2Ar= {TranslateAr.chargeCaption2}
        serviceCaption3En= {TranslateEn.chargeCaption3}
        serviceCaption3Ar= {TranslateAr.chargeCaption3}
        serviceContentLi1En= {TranslateEn.chargeCaption31}
        serviceContentLi1Ar= {TranslateAr.chargeCaption31}
        serviceContentLi2En= {TranslateEn.chargeCaption32}
        serviceContentLi2Ar= {TranslateAr.chargeCaption32}
        serviceContentLi3En= {TranslateEn.chargeCaption33}
        serviceContentLi3Ar= {TranslateAr.chargeCaption33}
        serviceContentLi4En= {TranslateEn.chargeCaption34}
        serviceContentLi4Ar= {TranslateAr.chargeCaption34}
        contInfoTitleEn= {TranslateEn.chargeInfoTitle}
        contInfoTitleAr= {TranslateAr.chargeInfoTitle}
        contInfoCaption1En= {TranslateEn.chargeInfoCaption1}
        contInfoCaption1Ar= {TranslateAr.chargeInfoCaption1}
        contInfoCaption2En= {TranslateEn.chargeInfoCaption2}
        contInfoCaption2Ar= {TranslateAr.chargeInfoCaption2}
        contInfoCaption3En= {TranslateEn.chargeInfoCaption3}
        contInfoCaption3Ar= {TranslateAr.chargeInfoCaption3}
        contInfoCaption4En= {TranslateEn.chargeInfoCaption4}
        contInfoCaption4Ar= {TranslateAr.chargeInfoCaption4}
        contInfoCaption5En= {TranslateEn.chargeInfoCaption5}
        contInfoCaption5Ar= {TranslateAr.chargeInfoCaption5}
      />
    </>
  )
}

export default Charge