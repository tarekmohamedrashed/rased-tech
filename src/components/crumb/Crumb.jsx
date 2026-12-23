import React from 'react'
import { Link } from 'react-router-dom'
import { langContext } from '../../shared/Context/store';
import './Crumb.scss';
import { RiArrowRightSLine, RiArrowLeftSLine } from "react-icons/ri";


const Crumb = ({back = '../', backAr = '', backEn = '', currentAr = '', currentEn = '', parentEn = null, parentAr = null}) => {

    let { isEng } = React.useContext(langContext);

  return (
    <div className="bread-crumbs">
        <Link className='back' to={back}>
            {isEng ? backEn : backAr}
        </Link>
        {parentEn &&
          <>
            {isEng ? <RiArrowRightSLine /> : <RiArrowLeftSLine />}
            <Link className='back' to={'../services'}>
                {isEng ? parentEn : parentAr}
            </Link>
          </>
        }
        {isEng ? <RiArrowRightSLine /> : <RiArrowLeftSLine />}
        <span className='current'>
            {isEng ? currentEn : currentAr}
        </span>
    </div>
  )
}

export default Crumb