// import React, { useState } from 'react'

// const Weather = () => { 
//     let [search,setSearch]=useState("");
//     let [weather,setWeather]=useState({});
//     let [error,setError]=useState(false);
//     let api={
//         key:"68fa96582517bf0650047a867cba06fb",
//         base:"https://api.openweathermap.org/data/2.5/weather"
//     }
//     function getWeather(){
//         fetch(`${api.base}?q=${search}&appid=${api.key}&units=metric`)
//         .then(res=>res.json()).then(data=>setWeather(data))
//         if(data.cod==="404")
//         {
//             setError(true)
//         }
//         else
//         {
//             setError(false)
//         }
//         setSearch("")
//         .catch(err=>console.log(err));
//     }
//   return (
//     <div>
//       <h1>welcome to weather page</h1>
//         <input type="text" placeholder='search city' onChange={e=>setSearch(e.target.value)} value={search}/>
//         <button onClick={getWeather}>Search</button>
//         {error &&<p>city not found</p>}
//         {weather.main && (
//             <>
//                 <p>city name is <b>{weather.name}</b></p>
//                 <p>temp is {weather.main.temp}<sup>o</sup>C</p>
//                 <p>description: {weather.weather[0].description}</p>
//             </>
//         )}
//     </div>
//   )
// }

// export default Weather;


import React, { useState } from 'react'
import './weather.css'

const Weather = () => { 
  let [search, setSearch] = useState("")
  let [weather, setWeather] = useState({})
  let [error, setError] = useState(false)

  let api = {
    key: "68fa96582517bf0650047a867cba06fb",
    base: "https://api.openweathermap.org/data/2.5/weather"
  }

  function getWeather() {
    fetch(`${api.base}?q=${search}&appid=${api.key}&units=metric`)
      .then(res => res.json())
      .then(data => {
        if (data.cod === "404") {
          setError(true)
          setWeather(error)
        } else {
          setWeather(data)
          setError(false)
        }
      })
      .catch(err => console.log(err))

    setSearch("")
  }

  return (
    <div className="weather-app">
      <div className="weather-card">

        <h1 className="weather-title">Weather Forecast</h1>

        <div className="search-section">
          <input
            type="text"
            className="search-input"
            placeholder="Search city"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          <button className="search-btn" onClick={getWeather}>
            Search
          </button>
        </div>

        {error && <p className="error-msg">City not found </p>}

        {weather.main && (
          <div className="weather-info">
            <p className="city-name">{weather.name}</p>
            <p className="temperature">
              {Math.round(weather.main.temp)}°C
            </p>
            <p className="description">
              {weather.weather[0].description}
            </p>
          </div>
        )}

      </div>
    </div>
  )
}

export default Weather
