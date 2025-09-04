const apiKey = '2249ea87fd7418b9d7f5b068536a8ff4'; 
const searchBtn = document.getElementById('searchBtn');
const cityInput = document.getElementById('cityInput');
const weatherResult = document.getElementById('weatherResult');


async function fetchWeather(city) {
    try {
        const cityEncoded = encodeURIComponent(city);

        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityEncoded}&units=metric&appid=${apiKey}`);
        const data = await response.json();

        if (data.cod !== 200) throw new Error(data.message);

        displayWeather(data);
        localStorage.setItem('lastCity', city); 
    } catch (error) {
        console.error(error); 
        weatherResult.textContent = `Error: ${error.message}`;
    }
}

function displayWeather(data) {
    weatherResult.innerHTML = `
        <h2>${data.name}, ${data.sys.country}</h2>
        <p>Temperature: ${data.main.temp}°C</p>
        <p>Weather: ${data.weather[0].description}</p>
        <p>Humidity: ${data.main.humidity}%</p>
    `;
}

searchBtn.addEventListener('click', () => {
    const city = cityInput.value.trim();
    if (city) fetchWeather(city);
});

window.addEventListener('load', () => {
    const lastCity = localStorage.getItem('lastCity');
    if (lastCity) {
        cityInput.value = lastCity;
        fetchWeather(lastCity);
    }
});
