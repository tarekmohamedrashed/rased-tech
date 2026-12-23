import React from 'react'
// import './index.scss'
// import { Link } from 'react-router-dom'
// import { TranslateEn } from '../../shared/languages/english'
// import { TranslateAr } from '../../shared/languages/arabic'
// import { BsArrowLeft, BsArrowRight } from "react-icons/bs";
import { langContext } from '../../shared/Context/store'
import Quotation from '../quotation/intex'

const Interested = () => {

    let { isEng } = React.useContext(langContext);

  return (
    // <div className="interested-section" dir={isEng ? 'ltr' : 'rtl'}>
    //     <div className="container">
    //         <div className="row d-flex justify-content-center align-items-center gy-3 gy-md-0">
    //             <div className="col-md-8 col-11">
    //                 <div className="interested-content">
    //                     <h3>
    //                         {isEng ? TranslateEn.interestedContent : TranslateAr.interestedContent} {' '}
    //                         <span>{isEng ? 'Rased Tech ?' : 'راصـد تِـك ؟'}</span>
    //                     </h3>
    //                 </div>
    //             </div>
    //             <div className="col-md-4 col-11">
    //                 <div className="section-content">
    //                     <Link
    //                         className='special-link'
    //                         to='../contact'
    //                     >
    //                         {isEng ? 
    //                             <> Contact Now <BsArrowRight className='ms-1'/></>
    //                             :
    //                             <> تواصـل الآن <BsArrowLeft className='me-1' /></>
    //                         }
    //                     </Link>
    //                 </div>
    //             </div>
    //         </div>
    //     </div>
        
    // </div>
    <div dir={isEng ? 'ltr' : 'rtl'}>
        <Quotation />
    </div>
  )
}

export default Interested