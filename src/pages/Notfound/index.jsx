import React from 'react'
import './index.scss'
import imgNotfound from '../../assets/404.png'

const Notfound = () => {
  return (
    <section className='notfound'>
      <img src={imgNotfound} alt="notfound-image" />
    </section>
  )
}

export default Notfound