import React from 'react';
import logo from '../../assets/logo.png'
const SiteLogo = () => {
      return (
            <div className='flex items-end'>
                  <img src={logo} alt="" />
                  <p className='text-3xl font-bold -m-2 '>ProFast</p>
            </div>
      );
};

export default SiteLogo;