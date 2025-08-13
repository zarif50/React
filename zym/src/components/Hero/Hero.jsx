import React from 'react'
import './Hero.css';
import Header from '../Header/Header';

const Hero = () => {
  return (
    <div className="hero">
      <div className="left-h">
        <Header />
        {/*  the best ad  */}
        <div className="the-best-ad">
          <div></div>
          <span>The Best fitness club in  the town</span>
        </div>
        <div className="hero-txt">
          <div>
            <span className='stroke-text'>Shape </span>
            <span>Your</span>
          </div>
          <div>
            <span>Ideal Body</span>
          </div>
          <div >
            <span>
              In here we will help you to shape and build ideal body and liveup your life to fullest
            </span>
          </div>
        </div>
        <div className="figures">
          <div>
            <span>+140</span>
            <span>Expert Coaches</span>
          </div>
          <div>
            <span>50+</span>
            <span>Fitness Program</span>
          </div>
          <div>
            <span>+978</span>
            <span>Member Joined</span>
          </div>
        </div>
      </div>


      <div className="right-h">right side</div>

    </div>
  )
}

export default Hero