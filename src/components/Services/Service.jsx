import React from 'react'
import { langContext } from '../../shared/Context/store';
import Crumb from '../crumb/Crumb';
// import { Link } from 'react-router-dom';
// import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import Interested from '../interested-section';

const Service = ({
    service,
    currentEn,
    currentAr,
    serviceTitleEn,
    serviceTitleAr,
    serviceCaption1En,
    serviceCaption1Ar,
    serviceCaption2En,
    serviceCaption2Ar,
    serviceCaption3En,
    serviceCaption3Ar,
    serviceContentLi1En,
    serviceContentLi1Ar,
    serviceContentLi2En,
    serviceContentLi2Ar,
    serviceContentLi3En,
    serviceContentLi3Ar,
    serviceContentLi4En,
    serviceContentLi4Ar,
    contInfoTitleEn,
    contInfoTitleAr,
    contInfoCaption1En,
    contInfoCaption1Ar,
    contInfoCaption2En,
    contInfoCaption2Ar,
    contInfoCaption3En,
    contInfoCaption3Ar,
    contInfoCaption4En,
    contInfoCaption4Ar,
    contInfoCaption5En,
    contInfoCaption5Ar,
}) => {

    let { isEng } = React.useContext(langContext);

  return (
    <section className="home-section services-page py-0" dir={isEng ? 'ltr' : 'rtl'}>
        <div className="container">
          <div className="row gx-0 gx-lg-4 d-flex justify-content-center mb-3 gx-0 gy-4 gy-lg-0">
            <div className="col-lg-12 col-11">
              <Crumb
                backEn='Home'
                backAr='الرئيسيــة'
                parentEn='Services'
                parentAr='الخدمــات'
                currentEn={currentEn}
                currentAr={currentAr}
              />
            </div>
            <div className="col-lg-4 col-11">
              <div className="section-content item">
                <h2>
                  {isEng ? serviceTitleEn : serviceTitleAr}
                </h2>
              </div>
            </div>
            <div className="col-lg-8 col-11">
              <div className="section-content item">
                <p>
                  <span>
                    {isEng ? serviceCaption1En : serviceCaption1Ar}
                  </span>
                  <span>
                    {isEng ? serviceCaption2En : serviceCaption2Ar}
                  </span>
                  <span>
                    {isEng ? serviceCaption3En : serviceCaption3Ar}
                  </span>
                  <ul>
                    <li>{isEng ? serviceContentLi1En : serviceContentLi1Ar}</li>
                    <li>{isEng ? serviceContentLi2En : serviceContentLi2Ar}</li>
                    <li>{isEng ? serviceContentLi3En : serviceContentLi3Ar}</li>
                    <li>{isEng ? serviceContentLi4En : serviceContentLi4Ar}</li>
                  </ul>
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className={`fixed-section item ${service} mt-5`}>
            <div className="container h-100 d-flex justify-content-center flex-column special-w">
                <div className="cont-info">
                    <h6>{isEng ? contInfoTitleEn : contInfoTitleAr}</h6>
                    <ul>
                        <li>{isEng ? contInfoCaption1En : contInfoCaption1Ar}</li>
                        <li>{isEng ? contInfoCaption2En : contInfoCaption2Ar}</li>
                        <li>{isEng ? contInfoCaption3En : contInfoCaption3Ar}</li>
                        <li>{isEng ? contInfoCaption4En : contInfoCaption4Ar}</li>
                        <li>{isEng ? contInfoCaption5En : contInfoCaption5Ar}</li>
                    </ul>
                </div>
                {/* <div className="section-content">
                    <Link
                        className='special-link'
                        to='../contact'
                    >
                        {isEng ? 
                            <> Contact Now <BsArrowRight className='ms-1'/></>
                            :
                            <>تواصـل الآن <BsArrowLeft className='me-1' /> </>
                        }
                    </Link>
                </div> */}
            </div>
        </div>
        <Interested />
      </section>
  )
}

export default Service