import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import './Searchbox.css'
import { useState } from 'react';

export default function SearchBox({updateInfo}){
    let [city, setCity] = useState("");
    let [error,setError] = useState(false);

    const API_URL = "https://api.openweathermap.org/data/2.5/weather";
    const API_KEY = "c04d47777e5b6b40e95b3aeb96d2a5e0";

    let getWeatherInfo = async () => {
        try{
           let response = await fetch(`${API_URL}?q=${city}&appid=${API_KEY}&units=metric`);
           let jsonResponse =await response.json();
           console.log(jsonResponse)
           let result = {
            city:jsonResponse.name,
            temp: jsonResponse.main.temp,
            tempMin: jsonResponse.main.temp_min,
            tempMax: jsonResponse.main.temp_max,
            humidity: jsonResponse.main.humidity,
            pressure: jsonResponse.main.pressure,
            feelsLike: jsonResponse.main.feels_like,
            weather: jsonResponse.weather[0].description,
        }
        console.log(result);
        return result;
        }
        catch(err) {
            throw err;
        }
    }

    let handleChange = (evt) => {
        setCity(evt.target.value);
    };

    let handleSubmit = async(evt) => {
        try{
            evt.preventDefault();
            console.log(city);
            setCity("")
            setError(false);
            let info= await getWeatherInfo();
            updateInfo(info);
        }
        catch(err){
            setError(true)
        }
        
        //console.log(jsonResponse.name);
    }

    return(
        <>
        <div className='SearchBox'>
        <h1>Search for Weather</h1>
        <form onSubmit={handleSubmit}>
        <TextField
          id="city" 
          label="City Name" 
          variant="outlined" 
          required 
          value={city}
          onChange={handleChange}/>
        <br /><br />
        <Button 
          variant="contained" 
          type="submit">Search</Button>
          {error && <p style={{color:"red"}}>No such place exists!</p>}
        </form>
        </div>
        </>
    )
}