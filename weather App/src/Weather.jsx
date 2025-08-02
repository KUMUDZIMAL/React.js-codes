import { useState } from "react";
import SearchBox from "./SearchBox";
import InfoBox from "./InfoBox";

export default  function Weather() {

    const [weatherInfo,setWeatherInfo]=useState({city:"",temp:"",feelsLike:"",temp_max:"",temp_min:"",humidity:"",pressure:"",weather:""})
    const [city, setCity] = useState("");
    


    
    return (
        <>
            <SearchBox city={city} setCity={setCity} weatherInfo={weatherInfo} setWeatherInfo={setWeatherInfo}/>
            <br></br>
            <br></br>
            <InfoBox city={city} weatherInfo={weatherInfo}/>
        </>
    );
}
