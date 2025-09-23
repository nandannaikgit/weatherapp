const API_KEY = "e601cf6b410fda5f81a25357b305ee28"; // Replace with your OpenWeatherMap API key
let unit = "metric"; // metric = °C, imperial = °F

const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const toggleUnit = document.getElementById("toggleUnit");
const result = document.getElementById("result");
const cityName = document.getElementById("cityName");
const weatherDesc = document.getElementById("weatherDesc");
const tempVal = document.getElementById("tempVal");
const feelsLike = document.getElementById("feelsLike");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("icon");
const errMsg = document.getElementById("errMsg");

async function getWeather(city) {
  errMsg.textContent = "";
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${API_KEY}`;
    const res = await fetch(url);
    const data = await res.json();

    if (data.cod !== 200) {
      throw new Error(data.message);
    }

    result.style.display = "block";
    cityName.textContent = `${data.name}, ${data.sys.country}`;
    weatherDesc.textContent = data.weather[0].description;
    tempVal.textContent = `${Math.round(data.main.temp)}°${unit === "metric" ? "C" : "F"}`;
    feelsLike.textContent = `${Math.round(data.main.feels_like)}°${unit === "metric" ? "C" : "F"}`;
    humidity.textContent = data.main.humidity;
    wind.textContent = data.wind.speed;
    icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`;
  } catch (error) {
    errMsg.textContent = "❌ " + error.message;
    result.style.display = "none";
  }
}

searchBtn.addEventListener("click", () => {
  const city = cityInput.value.trim();
  if (city) getWeather(city);
  else errMsg.textContent = "❌ Please enter a city name.";
});

cityInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") searchBtn.click();
});

toggleUnit.addEventListener("click", () => {
  unit = unit === "metric" ? "imperial" : "metric";
  toggleUnit.textContent = unit === "metric" ? "°C" : "°F";
  if (cityName.textContent) {
    getWeather(cityInput.value.trim());
  }
});
