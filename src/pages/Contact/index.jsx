import React from 'react'
import { langContext } from '../../shared/Context/store';
import './index.scss'
import contactImage from '../../assets/home/contact-image.jpg'
import HeaderSection from '../../components/Header-Section';
import Crumb from '../../components/crumb/Crumb';
import { TranslateEn } from '../../shared/languages/english';
import { TranslateAr } from '../../shared/languages/arabic';

const Contact = () => {

  React.useEffect(() => {
    const timeout = setTimeout(() => {
      window.scrollTo(0, 0);
    }, 0);
    $('.contact').addClass('active');

    return () => {
      clearTimeout(timeout)
      $('.contact').removeClass('active');
    }
  }, [])

  let { isEng } = React.useContext(langContext);


  const defaultState = {
    fullName: '',
    phone: '',
    email: '',
    subject: '',
    message: ''
  }

  const [values, setValues] = React.useState(defaultState);

  const changeState = (e) => {
    setValues((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const submitForm = (e) => {
    e.preventDefault();
    setValues(defaultState)
  }


  return (
    <>
      <HeaderSection image={contactImage} />
      <section className="home-section contacts-page pb-5" dir={isEng ? 'ltr' : 'rtl'}>
        <div className="container">
          <div className="row gx-0 gx-md-5 gy-0 d-flex justify-content-center mb-3">
            <div className="col-lg-12 col-11">
              <Crumb
                backEn='Home'
                backAr='الرئيسيــة'
                currentEn='Contact Us'
                currentAr='تواصـل معنـا'
              />
            </div>
            <div className="col-lg-4 col-md-6 col-11">
              <div className="section-content">
                <h2>
                  {isEng ? TranslateEn.contactTitle : TranslateAr.contactTitle}
                </h2>
                <p>
                  <span>
                    {isEng ? TranslateEn.contactCaption : TranslateAr.contactCaption}
                  </span>
                </p>
              </div>
            </div>
            <div className="col-lg-8 col-md-6 col-11">
              <form className="container-form" onSubmit={submitForm}>
                <div className="cont-input">
                  <label htmlFor="fullName">{isEng ? 'Full Name' : 'الاسـم'}</label>
                  <input type="text" name="fullName" id="fullName" className='form-control' value={values.fullName} onChange={changeState} placeholder={isEng ? 'Your full name' : 'اسمـك بالكامل'} required />
                </div>
                <div className="cont-input">
                  <label htmlFor="phone">{isEng ? 'Phone Number' : 'رقـم الهاتـف'}</label>
                  <input type="tel" name="phone" id="phone" className='form-control' value={values.phone} onChange={changeState} placeholder={isEng ? 'Your phone number' : 'رقـم الهاتـف'} />
                </div>
                <div className="cont-input">
                  <label htmlFor="email">{isEng ? 'Email' : 'البريد الإلكترونى'}</label>
                  <input type="email" name="email" id="email" className='form-control' value={values.email} onChange={changeState} placeholder={isEng ? 'Your Email Address' : 'البريد الإلكترونى'} required />
                </div>
                <div className="cont-input">
                  <label htmlFor="subject">{isEng ? 'Subject' : 'الموضـوع'}</label>
                  <input type="text" name="subject" id="subject" className='form-control' value={values.subject} onChange={changeState} placeholder='request a service' />
                </div>
                <div className="cont-input">
                  <label htmlFor="message">{isEng ? 'Message' : 'الرسالـة'}</label>
                  <textarea name="message" id="message" cols="20" rows="5" className='form-control' value={values.message} onChange={changeState} placeholder='please, I need a ...' />
                </div>

                <button 
                  className='special-link'
                >
                  {isEng ? 
                    'Send'
                    :
                    'إرسـال'
                  }
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Contact