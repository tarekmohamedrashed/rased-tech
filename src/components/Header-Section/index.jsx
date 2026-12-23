import React from 'react';
import './index.scss'

const HeaderSection = ({image}) => {
  return (
    <section className='headerSection' style={{backgroundImage: `url(${image})`}}></section>
  )
}

export default HeaderSection