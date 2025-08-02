import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import SearchIcon from '@mui/icons-material/Search';
import { useState } from 'react';


export default function SearchBox({city,setCity,weatherInfo, setWeatherInfo}) {
    const API_KEY = "6027aeac0026826965f552f0230a010d";
    const URL = `https://api.openweathermap.org/data/2.5/weather`;
    
    const getWeatherInfo=async ()=>{
        try {
         
            let response = await fetch(`${URL}?q=${city}&appid=${API_KEY}&units=metric`);
            if (!response.ok) {
                throw new Error('Network response was not ok');
            }
            let data = await response.json();
            const result={
                city:city,
                temp:data.main.temp,
                feelsLike:data.main.feels_like,
                temp_max:data.main.temp_max,
                temp_min: data.main.temp_min,
                humidity:data.main.humidity,
                pressure:data.main.pressure,
                weather:data.weather[0].description
            }
            setWeatherInfo(result)
            
            console.log(result);
            
      
        } catch (error) {
            console.error('Error fetching weather data:', error);
        }

    }
  
  
  

    const handleSubmit = async (evt) => {
        evt.preventDefault();
       getWeatherInfo();
       setCity("")
    };

    const handleChange = (evt) => {
        setCity(evt.target.value);
    };

    
    return (
        <div>
            <form onSubmit={handleSubmit}>
                <TextField 
                    id="outlined-basic" 
                    label="Enter City" 
                    variant="outlined" 
                    color='secondary' 
                    value={city} 
                    onChange={handleChange}
                    required 
                />
                <br /><br />
                <Button 
                    variant="contained" 
                    type="submit" 
                    size="large" 
                    endIcon={<SearchIcon />}
                >
                    Search
                </Button>
            </form>
        </div>
    );
}
