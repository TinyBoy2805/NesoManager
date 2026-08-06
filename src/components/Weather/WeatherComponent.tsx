import { useState, useEffect } from "react";
import { api } from "../../utils/axios";
import scss from './WeatherComponent.module.scss'
import { LocationOn, ThermostatRounded } from "@mui/icons-material";
import Snowfall from 'react-snowfall'
import Weather from "./Weather";
import clearDay from "@meteocons/svg/fill/clear-day.svg";
import clearNight from "@meteocons/svg/fill/clear-night.svg";

import partlyCloudyDay from "@meteocons/svg/fill/partly-cloudy-day.svg";
import partlyCloudyNight from "@meteocons/svg/fill/partly-cloudy-night.svg";
import overcast from "@meteocons/svg/fill/overcast.svg";

import rain from "@meteocons/svg/fill/rain.svg";
import drizzle from "@meteocons/svg/fill/drizzle.svg";
import thunderstormsDayRain from "@meteocons/svg/fill/thunderstorms-day-rain.svg";
import thunderstormsNightRain from "@meteocons/svg/fill/thunderstorms-night-rain.svg";

import snow from "@meteocons/svg/fill/snow.svg";

import fogDay from "@meteocons/svg/fill/fog-day.svg";
import fogNight from "@meteocons/svg/fill/fog-night.svg";

import dustDay from "@meteocons/svg/fill/dust-day.svg";
import dustNight from "@meteocons/svg/fill/dust-night.svg";

import wind from "@meteocons/svg/fill/wind.svg";
import tornado from "@meteocons/svg/fill/tornado.svg";

type Weather = {
    main: string;
    description: string;
    temperature: number;
    location: string;
    icon: string
}

// const isRain = (weather: Weather): boolean=>
// {
//     // return (weather.main === 'Rain') ||
// }

const temperatureColor = (temp: number) =>
{
    if (temp < 0) return "#001eff";      // Purple
    if (temp < 15) return "#4FC3F7";     // Blue
    if (temp < 25) return "#2DE1C2";     // Cyan
    if (temp < 32) return "#ceff74";     // Green
    if (temp < 38) return "#FFC857";     // Yellow
    return "#FF6B6B";                    // Red
};


const WeatherComponent = ()=>
{

    const [weather, setWeather] = useState<Weather>()
    const [loading, setLoading] = useState<boolean>(true);

    const weatherMap = {
        Clear:
        {
            day: clearDay,
            night: clearNight,
        },

        Clouds:
        {
            day: partlyCloudyDay,
            night: partlyCloudyNight,
        },

        Overcast:
        {
            day: overcast,
            night: overcast,
        },

        Rain:
        {
            day: rain,
            night: rain,
        },

        Drizzle:
        {
            day: drizzle,
            night: drizzle,
        },

        Thunderstorm:
        {
            day: thunderstormsDayRain,
            night: thunderstormsNightRain,
        },

        Snow:
        {
            day: snow,
            night: snow,
        },

        Mist:
        {
            day: fogDay,
            night: fogNight,
        },

        Fog:
        {
            day: fogDay,
            night: fogNight,
        },

        Haze:
        {
            day: fogDay,
            night: fogNight,
        },

        Smoke:
        {
            day: fogDay,
            night: fogNight,
        },

        Dust:
        {
            day: dustDay,
            night: dustNight,
        },

        Sand:
        {
            day: dustDay,
            night: dustNight,
        },

        Ash:
        {
            day: dustDay,
            night: dustNight,
        },

        Squall:
        {
            day: wind,
            night: wind,
        },

        Tornado:
        {
            day: tornado,
            night: tornado,
        },
    };





    useEffect(() =>
    {
        const fetchWeather = async ()=>
        {
            navigator.geolocation.getCurrentPosition(async (position) =>
            {
                const { latitude, longitude } = position.coords;

                const API_KEY = "9fa02e4f3e0b0c312ef15e9b49fcecde";
                const url = `https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`;

                const res = await api.get(url);

                const isDay = res?.data?.weather[0]?.icon.endsWith("d")
                const icon = weatherMap[res?.data?.weather[0]?.main as keyof typeof weatherMap]?.[isDay ? "day":"night"]

                const weather: Weather = {
                    main: res.data.weather[0].main,
                    description: res.data.weather[0].description,
                    temperature: Math.round(res.data.main.temp),
                    location: res.data.name,
                    icon
                };
                setWeather(weather)
                setLoading(false);

            },(error) =>
            {
                console.error("Can't get coordinate:", error);
                setLoading(false);
            }
            )
        }

        fetchWeather()

        const interval = setInterval(fetchWeather, 10 * 60 * 1000)

        return ()=> clearInterval(interval)

  }, [])

  if (!weather) return null;

  return(
    <div className={scss.weatherContainer}>
        {
            weather.description.toLowerCase().includes("rain") ? <Weather typeWeather={weather.description}/> : ""
        }

                 {/* <Snowfall
             color="#9ea1e0"
             snowflakeCount={80}
             speed={[0.3, 1]}
             radius={[0.8, 2.2]}
             style={{
                    position: "fixed",
                     width: "100vw",
                   height: "100vh",
                    zIndex: 11,
                 }}/> */}

        <p style={{color: "#858AE3"}}>
            <LocationOn/>
            {loading?"Loading...":weather?.location}
        </p>
        <p style={{color: "#BCE784"}}>
            <div style={{
                width: "32px", height: "32px"
            }}>
                <img src={weather.icon} />
            </div>
            {loading?"Loading...":weather?.main} • {loading?"Loading...":weather?.description}
        </p>
        <p style={{color: temperatureColor(weather?.temperature)}}>
            <ThermostatRounded/>
            {loading?"Loading...":weather?.temperature}°C
        </p>
    </div>
  )

}

export default WeatherComponent
















