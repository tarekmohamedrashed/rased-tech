import React from 'react'
import vacuumImage from '../../../assets/home/central-vacuum/vacuum5.jpg'
import '../index.scss'
import { TranslateEn } from '../../../shared/languages/english';
import { TranslateAr } from '../../../shared/languages/arabic';
import HeaderSection from '../../../components/Header-Section';
import Service from '../../../components/Services/Service';

const Vacuum = () => {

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
      <HeaderSection image={vacuumImage} />
      <Service
        service= 'vacuum'
        currentEn= 'Central Vacuum'
        currentAr= 'المكانس المركزية'
        serviceTitleEn= {TranslateEn.vacuumTitle}
        serviceTitleAr= {TranslateAr.vacuumTitle}
        serviceCaption1En= {TranslateEn.vacuumCaption1}
        serviceCaption1Ar= {TranslateAr.vacuumCaption1}
        serviceCaption2En= {TranslateEn.vacuumCaption2}
        serviceCaption2Ar= {TranslateAr.vacuumCaption2}
        serviceCaption3En= {TranslateEn.vacuumCaption3}
        serviceCaption3Ar= {TranslateAr.vacuumCaption3}
        serviceContentLi1En= {TranslateEn.vacuumCaption31}
        serviceContentLi1Ar= {TranslateAr.vacuumCaption31}
        serviceContentLi2En= {TranslateEn.vacuumCaption32}
        serviceContentLi2Ar= {TranslateAr.vacuumCaption32}
        serviceContentLi3En= {TranslateEn.vacuumCaption33}
        serviceContentLi3Ar= {TranslateAr.vacuumCaption33}
        serviceContentLi4En= {TranslateEn.vacuumCaption34}
        serviceContentLi4Ar= {TranslateAr.vacuumCaption34}
        contInfoTitleEn= {TranslateEn.vacuumInfoTitle}
        contInfoTitleAr= {TranslateAr.vacuumInfoTitle}
        contInfoCaption1En= {TranslateEn.vacuumInfoCaption1}
        contInfoCaption1Ar= {TranslateAr.vacuumInfoCaption1}
        contInfoCaption2En= {TranslateEn.vacuumInfoCaption2}
        contInfoCaption2Ar= {TranslateAr.vacuumInfoCaption2}
        contInfoCaption3En= {TranslateEn.vacuumInfoCaption3}
        contInfoCaption3Ar= {TranslateAr.vacuumInfoCaption3}
        contInfoCaption4En= {TranslateEn.vacuumInfoCaption4}
        contInfoCaption4Ar= {TranslateAr.vacuumInfoCaption4}
        contInfoCaption5En= {TranslateEn.vacuumInfoCaption5}
        contInfoCaption5Ar= {TranslateAr.vacuumInfoCaption5}
      />
    </>
  )
}

export default Vacuum