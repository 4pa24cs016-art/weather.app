async function getWeather() {
  let city = document.getElementById("city").value;
  let result = document.getElementById("result");
  result.innerText = "Loading...";

  // 1. City name -> latitude, longitude
  let geo = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
  let geoData = await geo.json();

  if (!geoData.results) {
    result.innerText = "City not found";
    return;
  }

  let lat = geoData.results[0].latitude;
  let lon = geoData.results[0].longitude;

  // 2. Latitude, longitude -> weather
  let weather = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`);
  let weatherData = await weather.json();

  let temp = weatherData.current_weather.temperature;
  let wind = weatherData.current_weather.windspeed;

  result.innerText = city + ": " + temp + "°C, Wind: " + wind + " km/h";
}