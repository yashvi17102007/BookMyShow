import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'

const Home = () => {
  return (
    <div>
      
      <header>
        <h1>book<span>MY</span>show</h1>
        <Link to='/search'><input
          type="search"
          placeholder='search for Movies, events, sports and activities'
        />
        </Link>
        <select name="Loction" id="location">
          <option value="">Indore</option>
          <option value="">Ratlam</option>
          <option value="">Ujjain</option>
          <option value="">Mumbai</option>
          <option value="">Delhi</option>

        </select>
        <Link to='/signin'><button className='sgn'>Log Out</button></Link>
      </header>


      <nav>
        <ul>
          <li> <a href="#Movies">Movies</a></li>
          <li><a href="#Primire">Premire</a></li>
          <li><a href="#Plays">Plays</a></li>
          <li><a href="#Event">Events</a></li>
          {/* <li><a href="#Activities">Activities</a></li> */}
          {/* <li><a href="#Sports">Sports</a></li> */}
        </ul>
      </nav>


      <section class="image">
        <img class="s2" src="https://i.ytimg.com/vi/9r-tT5IN0vg/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLAH79cxAbWG_oOaOxCYxZSzpJGEhQ" alt="" />
      </section>
      <section class="recomsection">
        <h1 id='Movies'>recommended Movies</h1>
        <div className="recomm">
          <img src="https://www.yashrajfilms.com/images/default-source/news1/saiyaara-poster.jpeg?sfvrsn=254cdecc_1" alt="" />
          <img src="https://preview.redd.it/dhadak-2-new-poster-v0-v2anqp6qfsbf1.png?auto=webp&s=30d6bb37e0c77484796ce49d99bd97f596bbf477" alt="" />
          <img src="https://m.media-amazon.com/images/M/MV5BNzhiNWUzMjktN2Y2NS00NzA5LWFkNjYtN2M4YTY0MDJlNjY0XkEyXkFqcGc@._V1_.jpg" alt="" />
          <img src="https://c.saavncdn.com/903/Tu-Jhoothi-Main-Makkaar-Hindi-2023-20230316165419-500x500.jpg" alt="" />
        </div>
      </section>
      <section id='Primire' class="primer">
        <img class="img1" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTR1G6EjFj4msZTgLa0z2WlL4CSYU41oXtbqo5Lp4_wUWJVA0qCEJTBvrU03fi2EaIWZtg&usqp=CAU" alt="" />

        <div className="logo">
          <h2>PREMIERE</h2>
          <p>watch new movies at home,every friday</p>
        </div>
        <div className="pri">
          <h4>premiere </h4>
          <p>Brand new releases every friday</p>
        </div>
        <div className="brand">
          <img src="https://theparallaxproductions.com/image/Ek-ladki-ko-dekha-768x960.jpg" alt="" />
          <img src="https://www.yashrajfilms.com/images/default-source/news1/saiyaara-poster.jpeg?sfvrsn=254cdecc_1" alt="" />
          <img src="https://images.justwatch.com/poster/319216988/s718/night-silence.jpg" alt="" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFd-jtnssxZzl6NCE_Vonr1AXZ1rdufP4Zfw&s" alt="" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQMePzmXZYMF9gKJ76KdqYYO6nQZC5aJe6QOQ&s" alt="" />
        </div>
        <div className="text">
          <h3>PREMIERE</h3>
          <h3>PREMIERE</h3>
          <h3>PREMIERE</h3>
          <h3>PREMIERE</h3>
          <h3>PREMIERE</h3>

        </div>
      </section>
      <section>
        <h2 id='Plays' class="st">
          Your Music Studio
        </h2>
        <div class="music">
          <img src="https://theparallaxproductions.com/image/Ek-ladki-ko-dekha-768x960.jpg" alt="" />
          <img src="https://i.pinimg.com/736x/70/37/88/7037883e471797ef9824d6771d0f89d0.jpg" alt="" />
          <img src="https://i.pinimg.com/736x/6a/40/5f/6a405f4f1d335078ecf05bc91ad5a020.jpg" alt="" />
          <img src="https://theparallaxproductions.com/image/Bharat-768x1024.jpg" alt="" />
          <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSWNMaWGUhfYg7OR_BAaA2dlaWSfVNS39siJg&s" alt="" />

        </div>
        <div className="textmusic">
          <h3>ak ldki ko dekha</h3>
          <h3>sorry</h3>
          <h3>dilliwaliye</h3>
          <h3>bharat</h3>
          <h3>bollywood</h3>
        </div>
      </section>
      <h2 id='Event' class="st">Laughter Therapy</h2>
      <section class="music">

        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQFd-jtnssxZzl6NCE_Vonr1AXZ1rdufP4Zfw&s" alt="" />
        <img src="https://assets-in.bmscdn.com/discovery-catalog/events/tr:w-400,h-600,bg-CCCCCC/et00131954-uyrgjcphva-portrait.jpg" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQTR10h1zbzl0itxM6XvvcnH5M4V2K4ybSHQA&s" alt="" />
        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRdoufZe23QDjJuX30GLlCGeEn5rNmiy_oVWQ&s" alt="" />
      </section>
      <section>
        <h2 className='se'>trending searches right now</h2>
        <div className="search">
          <div className="saiyara">
            <h4>saiyaara</h4>
            <p>movie</p>
          </div>
          <div className="dhakad">
            <h4>dhadak 2</h4>
            <p>movie</p>

          </div>
          <div className="ldki">
            <h4>ak ldki ko dekha</h4>
            <p>song</p>
          </div>
          <div className="punit">
            <h4>therapy by punit</h4>
            <p>laughter</p>
          </div>
          <div className="night">
            <h4>night silence</h4>
            <p>premire</p>

          </div>
        </div>
      </section>
      <section class="footer">
        <h5>List your Show Got a show, event, activity or a great experience? Partner with us & get listed on BookMyShow</h5>
        <Link to='contact'><button>contact now!</button></Link>
        <h1>Book <span>My</span>show</h1>
        <p>Copyright 2025© Bigtree Entertainment Pvt. Ltd. All Rights Reserved </p>
        <p>  punishable by law tent and urges used on this site are copyright protected and copyrights vests with the respective owners. The usage of the content and images on this website is int works and no endorsement of the artist shall be implied. Unauthorized bed and</p>
      </section>
    </div>
    
  )
}

export default Home