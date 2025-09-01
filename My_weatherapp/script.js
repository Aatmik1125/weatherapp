const api = {
  key: "fcc8de7015bbb202209bbf0261babf4c", 
  base: "https://api.openweathermap.org/data/2.5/"
};

const searchbox = document.querySelector('.search-box');
searchbox.addEventListener('keypress', setQuery);

const backgrounds = {
  Clear: "url('https://img.freepik.com/premium-photo/land-air-atmosphere-bright-blue-sky-abstract-clear-texture-with-white-cloud_29332-2430.jpg?semt=ais_hybrid&w=740&q=80')",
  Clouds: "url('https://media.istockphoto.com/id/1407807185/photo/looking-up-storm-cloud.jpg?s=612x612&w=0&k=20&c=rmD6icZY0Vz5mW_vQHuB2U_MRX3KXwRVcUaZJnBWe18=')",
  Rain: "url('https://static.vecteezy.com/system/resources/thumbnails/042/146/565/small/ai-generated-beautiful-rain-day-view-photo.jpg')",
  Drizzle: "url('https://risingkashmir.blr1.digitaloceanspaces.com/wp-content/uploads/2024/05/04101556/92e3b288-12d2-4538-a738-e36e158448eb.jpeg')",
  Thunderstorm: "url('https://static.independent.co.uk/2021/06/16/15/newFile-5.jpg')",
  Snow: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQux4Kr8Sl2HCl-7XZ1ddUa-2iH5kA6uH3QXQ&s')",
  Mist: "url('https://media.istockphoto.com/id/1630907873/photo/landscape-view-at-a-the-sunrise.jpg?s=612x612&w=0&k=20&c=63_O9q_-JjfQGbFnfaJj7OXmRSop9N4PKsek9ywtSE0=')",
  Haze: "url('https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsE6PifAQMWULLyQOKd2uG21rNIy5gchx5sw&s')",
  Default: "url('https://img.freepik.com/premium-photo/large-fluffy-white-cloud-dominates-clear-blue-sky-vast-expanse-calm-blue-ocean-water_107062-14988.jpg')"
};

// Handle enter key
function setQuery(evt) {
  if (evt.keyCode === 13) {
    getResults(searchbox.value);
  }
}

// Fetch weather by city
function getResults(query) {
  fetch(`${api.base}weather?q=${query}&units=metric&appid=${api.key}`)
    .then(res => res.json())
    .then(displayResults)
    .catch(() => alert("Error fetching data"));
}

function displayResults(weather) {
  if (weather.cod !== 200) {
    alert("City not found!");
    return;
  }

  document.querySelector('.location .city').innerText = weather.name;

  // ✅ Country flag from flagcdn
  let flag = document.querySelector('.flag');
  flag.src = `https://flagcdn.com/w40/${weather.sys.country.toLowerCase()}.png`;
  flag.alt = weather.sys.country;

  let now = new Date();
  document.querySelector('.location .date').innerText = dateBuilder(now);

  document.querySelector('.current .temp').innerHTML = `${Math.round(weather.main.temp)}<span>°c</span>`;
  document.querySelector('.current .weather').innerText = weather.weather[0].main;
  document.querySelector('.current .hi-low').innerText = `${Math.round(weather.main.temp_min)}°c / ${Math.round(weather.main.temp_max)}°c`;

  document.querySelector('.humidity').innerText = `Humidity: ${weather.main.humidity}%`;
  document.querySelector('.wind').innerText = `Wind: ${Math.round(weather.wind.speed * 3.6)} km/h`;
  document.querySelector('.pressure').innerText = `Pressure: ${weather.main.pressure} hPa`;

  // ✅ Dynamic background
  let condition = weather.weather[0].main;
  document.body.style.backgroundImage = backgrounds[condition] || backgrounds.Default;
}

// Auto detect location
window.onload = () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(pos => {
      let lat = pos.coords.latitude;
      let lon = pos.coords.longitude;
      fetch(`${api.base}weather?lat=${lat}&lon=${lon}&units=metric&appid=${api.key}`)
        .then(res => res.json())
        .then(displayResults);
    }, () => {
      getResults("Pune");
    });
  } else {
    getResults("Pune");
  }
};

// Date builder
function dateBuilder(d) {
  let months = ["January","February","March","April","May","June","July","August","September","October","November","December"];
  let days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

  let day = days[d.getDay()];
  let date = d.getDate();
  let month = months[d.getMonth()];
  let year = d.getFullYear();

  return `${day} ${date} ${month} ${year}`;
}
