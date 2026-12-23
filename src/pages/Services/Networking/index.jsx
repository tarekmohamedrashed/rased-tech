import React from 'react'
import networkingImage from '../../../assets/home/networking/network4.jpeg'
import '../index.scss'
import { TranslateEn } from '../../../shared/languages/english';
import { TranslateAr } from '../../../shared/languages/arabic';
import HeaderSection from '../../../components/Header-Section';
import Service from '../../../components/Services/Service';

const Networking = () => {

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
      <HeaderSection image={networkingImage} />
      <Service
        service= 'networking'
        currentEn= 'Networking'
        currentAr= 'الشبكــات'
        serviceTitleEn= {TranslateEn.networkingTitle}
        serviceTitleAr= {TranslateAr.networkingTitle}
        serviceCaption1En= {TranslateEn.networkingCaption1}
        serviceCaption1Ar= {TranslateAr.networkingCaption1}
        serviceCaption2En= {TranslateEn.networkingCaption2}
        serviceCaption2Ar= {TranslateAr.networkingCaption2}
        serviceCaption3En= {TranslateEn.networkingCaption3}
        serviceCaption3Ar= {TranslateAr.networkingCaption3}
        serviceContentLi1En= {TranslateEn.networkingCaption31}
        serviceContentLi1Ar= {TranslateAr.networkingCaption31}
        serviceContentLi2En= {TranslateEn.networkingCaption32}
        serviceContentLi2Ar= {TranslateAr.networkingCaption32}
        serviceContentLi3En= {TranslateEn.networkingCaption33}
        serviceContentLi3Ar= {TranslateAr.networkingCaption33}
        serviceContentLi4En= {TranslateEn.networkingCaption34}
        serviceContentLi4Ar= {TranslateAr.networkingCaption34}
        contInfoTitleEn= {TranslateEn.networkInfoTitle}
        contInfoTitleAr= {TranslateAr.networkInfoTitle}
        contInfoCaption1En= {TranslateEn.networkInfoCaption1}
        contInfoCaption1Ar= {TranslateAr.networkInfoCaption1}
        contInfoCaption2En= {TranslateEn.networkInfoCaption2}
        contInfoCaption2Ar= {TranslateAr.networkInfoCaption2}
        contInfoCaption3En= {TranslateEn.networkInfoCaption3}
        contInfoCaption3Ar= {TranslateAr.networkInfoCaption3}
        contInfoCaption4En= {TranslateEn.networkInfoCaption4}
        contInfoCaption4Ar= {TranslateAr.networkInfoCaption4}
        contInfoCaption5En= {TranslateEn.networkInfoCaption5}
        contInfoCaption5Ar= {TranslateAr.networkInfoCaption5}
      />
    </>
  )
}

export default Networking