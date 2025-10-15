import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import ThunderstormIcon from '@mui/icons-material/Thunderstorm';
import SunnyIcon from '@mui/icons-material/Sunny';
import AcUnitIcon from '@mui/icons-material/AcUnit';

export default function InfoBox({ info }) {
  const INIT_URL = "https://images.unsplash.com/photo-1504384308090-c894fdcc538d";


const HOT_URL = "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=60";
const COLD_URL = "https://images.unsplash.com/photos/person-wearing-jacket-and-backpack-9GBwZrbT0QU";
const RAIN_URL = "https://images.unsplash.com/photo-1527766833261-b09c3163a791?auto=format&fit=crop&w=800&q=60";



  return (
    <div className="InfoBox">
      <Card sx={{ maxWidth: 345, margin: "auto", mt: 2 }}>
        <CardMedia
          component="img"
          alt="weather image"
          height="200"
          image={info.humidity >80 ? RAIN_URL :info.temp >15 ? HOT_URL : COLD_URL}
        />
        <CardContent>
                        <Typography gutterBottom variant="h5" component="div">
                {info.city}{" "}
                {info.humidity > 80 ? (
                    <ThunderstormIcon />
                ) : info.temp > 15 ? (
                    <SunnyIcon />
                ) : (
                    <AcUnitIcon />
                )}
                </Typography>

          <Typography variant="body2" sx={{ color: 'text.secondary' }} component={"span"}>
            <div>Temperature = {info.temp}°C</div>
            <div>Humidity = {info.humidity}%</div>
            <div>Min Temp = {info.tempMin}°C</div>
            <div>Max Temp = {info.tempMax}°C</div>
            <div>Feels Like = {info.feelslike}°C</div>
            <p>Weather: {info.weather}</p>
          </Typography>
        </CardContent>
      </Card>
    </div>
  );
}
