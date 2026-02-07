import React from 'react'
import './Home.css'
import Navbar from '../../components/Navbar/Navbar'
import hero_img from '../../assets/hero_banner.jpg'
import hero_tittle from '../../assets/hero_title.png'
import play_icon from '../../assets/play_icon.png'
import info_icon from '../../assets/info_icon.png'
import TitleCards from '../../components/TitleCards/TitleCards'
import Footer from '../../components/Footer/Footer'

const Home = () => {
  return (
    <div className="home">
      <Navbar />

      <div className="hero">
        <img src={hero_img} alt="" className="banner-img" />
        <div className="hero-caption">
          <img src={hero_tittle} alt="" className="caption-img" />
          <p>Watch the new thriller series now.</p>

          <div className="hero-btns">
            <button className="btn">
              <img src={play_icon} alt="" />Play
            </button>
            <button className="btn dark-btn">
              <img src={info_icon} alt="" />More Info
            </button>
          </div>

          <TitleCards />
        </div>
      </div>

      <div className="more-cards">
        <TitleCards title="Blockbuster Movies" category="popular" />
        <TitleCards title="Trending Now" category="top_rated" />
        <TitleCards title="New Releases" category="upcoming" />
        <TitleCards title="Top 10 in India" category="now_playing" />
      </div>

      <Footer />
    </div>
  )
}

export default Home
