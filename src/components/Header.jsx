import React from 'react'
import homeIcon from '../assets/home.svg'
import notificationIcon from '../assets/notification.svg'
import saveIcon from '../assets/save.svg'
import userIcon from '../assets/user.svg'
import {useNavigate} from 'react-router-dom';


const Header = () => {
  const navigate = useNavigate();
  return (
    <header>
      <div className='heading'>
        <p>TravelMedia.in</p>
      </div>
      <div className="icons">
        <img onClick={()=>navigate('/')}src={homeIcon} alt="Home" className="home-icon" />
        <img src={notificationIcon} alt="Home" className="home-icon" />
        <img src={saveIcon} alt="Home" className="home-icon" />
        <img src={userIcon} alt="Home" className="home-icon" />
      </div>
    </header>
  )
}

export default Header