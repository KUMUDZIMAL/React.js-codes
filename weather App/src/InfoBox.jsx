// import { useState } from "react"
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';

import Typography from '@mui/material/Typography';

export default function InfoBox({city,weatherInfo}){
   const hot_url='hot.jpg'
   const cold_url='cold.jpg'
   const rain_url='rain.jpg'
 
   return(<>
   {weatherInfo.city?<Card sx={{ maxWidth: 345 }}>
   <CardMedia
     sx={{ height: 140 }}
     image={weatherInfo.city?weatherInfo.humidity>80?rain_url:weatherInfo.temp>15?hot_url:cold_url:null}
     title="green iguana"
   />
   <CardContent>
     <Typography gutterBottom variant="h5" component="div">
    {weatherInfo.city}
     </Typography>
     <Typography variant="body2" color="text.secondary" component='span'>
{/* <p>{result.temp}</p> */}
{weatherInfo.temp?<p style={{color:'black'}}> temp:{weatherInfo.temp}</p>:null}
{weatherInfo.feelsLike?<p style={{color:'black'}}>feels like:{weatherInfo.feelsLike}</p>:null}
{weatherInfo.temp_max?<p style={{color:'black'}}>temp_max:{weatherInfo.temp_max}</p>:null}
{weatherInfo.temp_min?<p style={{color:'black'}}>temp_min:{weatherInfo.temp_min}</p>:null}
{weatherInfo.pressure?<p style={{color:'black'}}>pressure:{weatherInfo.pressure}</p>:null}
{weatherInfo.humidity?<p style={{color:'black'}}>humidity:{weatherInfo.humidity}</p>:null}
{weatherInfo.weather?<p style={{color:'black'}}>weather:{weatherInfo.weather}</p>:null}

     </Typography>
   </CardContent>
 </Card>:null}
 </>
)}

