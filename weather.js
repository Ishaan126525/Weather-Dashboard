const API_KEY = "d78bca4485524db399b132250251712";

function getWeather() {
    const city = document.getElementById("cityInput").value;
    const resultDiv = document.getElementById("weatherResult");

    if (city === "") {
        resultDiv.innerHTML = "<p>Please enter a city name.</p>";
        return;
    }

    const url = `https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${city}&aqi=no`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            if (data.error) {
                resultDiv.innerHTML = `<p>${data.error.message}</p>`;
                return;
            }

    resultDiv.innerHTML = `
        <h2>${data.location.name}, ${data.location.country}</h2>
        <p>🌡️ Temperature: ${data.current.temp_c} °C</p>
        <p>🌥️ Condition: ${data.current.condition.text}</p>
        <p>💨 Wind: ${data.current.wind_kph} km/h</p>
        <p>💧 Humidity: ${data.current.humidity}%</p>
        `;
        })
        .catch(error => {
            resultDiv.innerHTML = "<p>Failed to fetch weather data.</p>";
            console.error(error);
            });
        }
    function goHome() {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }

    function goSearch() {
        document.getElementById("search").scrollIntoView({
            behavior: "smooth"
        });
    }

    function goAbout() {
        document.getElementById("about").scrollIntoView({
            behavior: "smooth"
        });
    }