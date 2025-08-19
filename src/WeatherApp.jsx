import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";
import { useState } from "react";

export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        city: "WonderLand", 
        feelsLike: 1007,
        humidity: 9,
        pressure: 1007,
        temp: 30.45,
        tempMax: 30.45,
        tempMin: 30.45,
        weather: "haze",
    })

    let updateInfo = (newInfo) => {
        setWeatherInfo(newInfo);
    }

    return(
        <>
        <div style={{textAlign:"center"}}>
            <h1>WeatherApp</h1>
            <SearchBox updateInfo={updateInfo}/>
            <br /><br />
            <InfoBox info ={weatherInfo}/>
        </div>
        </>
    )
}