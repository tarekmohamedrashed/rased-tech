import React from 'react'
import { langContext } from '../../shared/Context/store';

const Card = ({image, titleEn, titleAr, captionEn, captionAr, isSale}) => {

    let { isEng } = React.useContext(langContext);

  return (
    <div className="col-lg-4 col-md-6 col-sm-11 col-10">
        <div className="service-slide">
            <img
                src={image}
                alt="service-item"
                loading='lazy'
            />
            <div className="content-service">
                <h5>
                    {isEng ? titleEn : titleAr}
                </h5>
                <p title={isEng ? captionEn : captionAr}>
                    {isEng ? captionEn.length > 100 ? `${captionEn.slice(0,100)}...` : captionEn : captionAr.length > 100 ? `${captionAr.slice(0,100)}...` : captionAr}
                </p>

                <div className="d-flex align-items-center gap-3">
                    <h6>
                        1.350 <small><sup>00</sup></small> {isEng ? `SAR` : `ريال`}
                    </h6>
                    <small className='prev'>1.800 <small><sup>00</sup></small> {isEng ? `SAR` : `ريال`}</small>
                </div>
            </div>
            {isSale && <div className="hot-offer">{isEng ? '25% off' : '25% خصم'}</div>}
        </div>
    </div>
  )
}

export default Card