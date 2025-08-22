import React, { useEffect, useState } from "react";
import { FaSearch } from "react-icons/fa";
import clear_icon from "../assets/clear.png";
import cloud_icon from "../assets/clouds.png";
import drizzle_icon from "../assets/drizzle.png";
import rain_icon from "../assets/rain.png";
import snow_icon from "../assets/snow.png";
import wind_icon from "../assets/wind.png";
import humidity_icon from "../assets/humidity.png";

const Weather = () => {
  const [weatherData, setWeatherData] = useState(null);
  const [city, setCity] = useState(""); 
  const [error, setError] = useState(""); 

  const allIcons = {
    "01d": clear_icon,
    "01n": clear_icon,
    "02d": cloud_icon,
    "02n": cloud_icon,
    "03d": cloud_icon,
    "03n": cloud_icon,
    "04d": cloud_icon,
    "04n": cloud_icon,
    "09d": drizzle_icon,
    "09n": drizzle_icon,
    "10d": rain_icon,
    "10n": rain_icon,
    "13d": snow_icon,
    "13n": snow_icon,
  };

  const search = async (cityName) => {
    try {
      setError(""); // reset error
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&appid=${
        import.meta.env.VITE_APP_ID
      }`;

      const response = await fetch(url);
      const data = await response.json();

      if (data.cod !== 200) {
        setError("City not found! Please try again.");
        setWeatherData(null);
        return;
      }

      const icon = allIcons[data.weather[0].icon] || clear_icon;

      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon,
      });

      setCity(""); 
    } catch (error) {
      setError("Something went wrong. Try again later!");
    }
  };

  useEffect(() => {
    search("Delhi"); 
  }, []);

  return (
    <div className="mx-auto my-auto bg-blue-500 p-12 rounded-lg">
      <div className="flex justify-center items-center gap-2">
        <input
          type="text"
          placeholder="Search"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="p-2 outline-none rounded-full pl-4"
        />
        <div
          onClick={() => city && search(city)}
          className="text-lg text-gray-500 rounded-full bg-white p-3 cursor-pointer"
        >
          <FaSearch />
        </div>
      </div>

     
      {error && (
        <p className="text-center text-red-200 font-semibold mt-3">{error}</p>
      )}

     
      {weatherData && (
        <div className="flex flex-col justify-center items-center">
          <img src={weatherData.icon} alt="" className="w-[150px] my-5" />
          <p className="text-7xl text-white">{weatherData.temperature}°c</p>
          <p className="text-4xl text-white mt-2">{weatherData.location}</p>

          <div className="w-full mt-8 text-white flex justify-between">
            <div className="flex items-center gap-2">
              <img src={humidity_icon} alt="" className="w-[36px]" />
              <div>
                <p className="text-lg font-semibold">
                  {weatherData.humidity} %
                </p>
                <span className="block text-sm">Humidity</span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <img src={wind_icon} alt="" className="w-[36px]" />
              <div>
                <p className="text-lg font-semibold">
                  {weatherData.windSpeed} km/h
                </p>
                <span className="block text-sm">Wind Speed</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Weather;
