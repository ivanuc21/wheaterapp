const inputCity = document.getElementById("city");
const buttonSearch = document.getElementById('search_button');
const containerResult = document.getElementById('result_box');

const titleCity = document.getElementById('city_name');
const dateElement = document.getElementById('date');
const weatherIcon = document.getElementById('weather_icon');
const weatherDescription = document.getElementById('weather_description');
const temperature = document.getElementById('temperature');
const humidityElement = document.getElementById('humidity');
const feelsLike = document.getElementById('feels_like');
const windSpeed = document.getElementById('wind_speed');
const API_KEY = 'fc94b1a88c932a9f182ae88fe9500aa3';

function showDate() {
    const date = new Date()
    const day = date.getDate()
    const month = date.getMonth() + 1
    const year = date.getFullYear()
    const fullDate = `${day}/${month}/${year}`
    dateElement.textContent = fullDate
}

buttonSearch.addEventListener('click', function () {
    const city = inputCity.value;

    if (city) {
        checkWeather(city)
    }
})

async function checkWeather(city) {
    const URL = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}&lang=es`;

    try {
        const response = await fetch(URL);
        const data = await response.json();
        console.log(data);

        if (data.cod === 404) {
            Swal.fire({
                icon: 'warning',
                title: 'Ciudad no encontrada',
                text: 'Verifica el nombre e intenta nuevamente.',
            });
            return;
        }
        showWeatherData(data);

    } catch (error) {
        Swal.fire({
            icon: 'error',
            title: 'Error',
            text: 'Ocurrió un problema al obtener los datos del clima.',
        });
        console.error(error);
    }
}

function showWeatherData(data) {
    const { name, main: { temp, humidity, feels_like }, weather: [{ description, icon }], wind: { speed } } = data

    const roundedTemp = Math.round(temp)
    const roundedFeelsLike = Math.round(feels_like)
    const wind_speed = (speed * 3.6).toFixed(1)

    const descriptionFirstLetter = description[0].toUpperCase()
    const descriptionRest = description.slice(1)
    const descriptionCapitalized = descriptionFirstLetter + descriptionRest
    titleCity.textContent = name;
    weatherIcon.src = `https://openweathermap.org/img/wn/${icon}.png`
    weatherDescription.textContent = descriptionCapitalized
    temperature.textContent = `${roundedTemp}°C`
    humidityElement.textContent = `Humedad: ${humidity}%`
    feelsLike.textContent = `Sensacion termica: ${roundedFeelsLike}°C`
    windSpeed.textContent = `Viento: ${wind_speed} km/h`
    console.log(humidity)
    containerResult.style.display = 'flex'

}

showDate()