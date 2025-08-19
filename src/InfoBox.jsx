import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import AcUnitIcon from '@mui/icons-material/AcUnit';
import WbSunnyIcon from '@mui/icons-material/WbSunny';
import "./InfoBox.css"

export default function InfoBox({info}){
  const COLD_URL = "https://plus.unsplash.com/premium_photo-1675271988124-55694ef43fd4?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OXx8Y29sZHxlbnwwfHwwfHx8MA%3D%3D";
  let Hot_URL = "https://images.unsplash.com/photo-1572246538688-3f326dca3951?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8c3VtbWVyfGVufDB8fDB8fHww";
  let Rain_URL = "https://images.unsplash.com/photo-1428592953211-077101b2021b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fHJhaW58ZW58MHx8MHx8fDA%3D";

    return (
        <>
        <div className='cardContainer'>
        <div className="InfoBox"></div>
        <Card sx={{ maxWidth: 345 }}>
          <CardMedia
            sx={{ height: 140 }}
            image={info.humidity>80 ? Rain_URL : info.temp > 15 ? Hot_URL : COLD_URL}
            title="green iguana"
          />
          <CardContent>
            <Typography gutterBottom variant="h5" component="div">
              {info.city}{" "}
              {info.humidity>80?(
                <ThunderstormIcon/>
              ) : info.temp > 15 ? (
                <WbSunnyIcon/>
              ) : (
                <AcUnitIcon/>
              )
            }

            </Typography>
            <Typography variant="body2" color='text.secondary' component={"span"}>
              <div>Temperature = {info.temp}&deg;C</div>
              <div>Min Temp = {info.tempMin}&deg;C</div>
              <div>Max Temp = {info.tempMax}&deg;C</div>
              <div>Humidity = {info.humidity}</div>
              <div>Pressure = {info.pressure}</div>
              <div>The weather is described as {info.weather} & FeelsLike {info.feelsLike}&deg;C</div>
            </Typography>
          </CardContent>
        </Card>
        </div>
        </>
    )
}