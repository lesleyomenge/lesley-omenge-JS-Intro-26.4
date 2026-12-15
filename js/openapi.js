// City coordinates
const cities = {
    mombasa: { name: "Mombasa, Kenya", lat: -4.05, lon: 39.67 },
    bangkok: { name: "Bangkok, Thailand", lat: 13.76, lon: 100.50 },
    milan: { name: "Milan, Italy", lat: 45.46, lon: 9.19 },
    hongkong: { name: "Hong Kong", lat: 22.32, lon: 114.17 },
    capetown: { name: "Cape Town, South Africa", lat: -33.92, lon: 18.42 },
    paris: { name: "Paris, France", lat: 48.86, lon: 2.35 },
    london: { name: "London, United Kingdom", lat: 51.51, lon: -0.13 },
    cebu: { name: "Cebu, Philippines", lat: 10.32, lon: 123.89 }
};

let requestId = 0;



// Fetch weather data for all cities
function getWeather() {
    const currentRequest = ++requestId;
    const display = document.getElementById("weather-display");
    display.innerHTML = "";

    for (const key in cities) {
        const city = cities[key];

        fetch(`https://api.open-meteo.com/v1/forecast?latitude=${city.lat}&longitude=${city.lon}&current=temperature_2m,relative_humidity_2m,wind_speed_10m`)
            .then(function(response) {
                if (!response.ok) {
                    throw new Error("Unable to load weather");
                }
                return response.json();
            })
            .then(function(data) {
                if (currentRequest !== requestId) {
                    return;
                }
                const weather = data.current;

                display.innerHTML += `
                <article class="city-card">
                    <img src="images/weather/${key}.jpg" alt="Travel photograph of ${city.name}">
            
                    <div class="city-data ${key}">
                        <h2>${city.name}</h2>
                        <p>${weather.temperature_2m}°C</p>
                        <hr>
                        <p>Humidity ${weather.relative_humidity_2m}% · Wind ${weather.wind_speed_10m} km/h</p>
                    </div>
                </article>
                `;
            })
            .catch(function(error) {
                console.log(error);
            });
    }
}



// Fetch air quality data for all cities
function getAirQuality() {
    const currentRequest = ++requestId;
    const display = document.getElementById("weather-display");
    display.innerHTML = "";

    for (const key in cities) {
        const city = cities[key];

        fetch(`https://air-quality-api.open-meteo.com/v1/air-quality?latitude=${city.lat}&longitude=${city.lon}&current=us_aqi,pm2_5,pm10`)
            .then(function(response) {
                if (!response.ok) {
                    throw new Error(`Unable to load air quality for ${city.name}: ${response.status}`);
                }
                return response.json();
            })
            .then(function(data) {
                if (currentRequest !== requestId) {
                    return;
                }
                const air = data.current;

                display.innerHTML += `
                <article class="city-card">
                    <img src="images/weather/${key}.jpg" alt="Travel photograph of ${city.name}">

                    <div class="city-data ${key}">
                        <h2>${city.name}</h2>
                        <p>AQI: ${air.us_aqi}</p>
                        <hr>
                        <p>PM2.5: ${air.pm2_5} · PM10: ${air.pm10} µg/m³</p>
                    </div>
                </article>
                `;
            })
            .catch(function(error) {
                console.log(error);
            });
    }
}

// Navigation buttons
const weatherButton = document.getElementById("weather-button");
const airQualityButton = document.getElementById("air-quality-button");

weatherButton.addEventListener("click", getWeather);
airQualityButton.addEventListener("click", getAirQuality);

// display weather when the page first loads
getWeather();