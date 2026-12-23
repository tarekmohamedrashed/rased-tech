import React from 'react'
import './Header.scss'
import Navbar from '../Navbar'
import { FaMobileScreen } from "react-icons/fa6";
import { FiMail } from "react-icons/fi";
import { FaRegClock } from "react-icons/fa";
import { langContext } from '../../shared/Context/store';

const Header = () => {

    let { isEng } = React.useContext(langContext);

    const topBarContent = [
        {
            id: 1,
            icon: null,
            content: <a href='tel:+966555637032' target="_blank">
                        <FaMobileScreen />
                        {isEng ? `CALL US : +966555637032` : `إتصـل بنـا : 966555637032+`}
                    </a>
        },
        {
            id: 2,
            icon: null,
            content: (
                <a 
                    href='mailto:info@rasedtech.com.sa' 
                    target="_blank"
                >
                    <FiMail />
                    info@rasedtech.com.sa
                </a>
            )
        },
        {
            id: 3,
            icon: <FaRegClock />,
            content: <span> {isEng ? 'Sat — Thur: 9 AM — 10 PM' : 'السبت - الخميس: 9 صباحاً - 10 مساء'}</span>
        }
    ]

  return (
    <header className='fixed-top' dir={isEng ? 'ltr' : 'rtl'}>
        <div className='top-bar'>
            <div className="container md-topBar-w">
                <ul>
                    {topBarContent.map(({id, icon, content}) => (
                        <li key={id}>
                            {icon}
                            {content}
                        </li>
                    ))}
                </ul>
            </div>
        </div>
        <Navbar />
    </header>
  )
}

export default Header