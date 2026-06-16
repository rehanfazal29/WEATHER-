const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";
const apikey = "&appid=58ac1dea19b3677be5bc2b5d720ae795";

const searchBox = document.querySelector(".searchbox");
const searchBtn = document.querySelector(".button");

const city = document.querySelector(".city");
const temperature = document.querySelector(".temperature");
const humidity = document.querySelector(".humidity");
const windspeed = document.querySelector(".windspeed");

async function checkWeather(cityName) {

    try {

        let response = await fetch(apiurl + cityName + apikey);

        if (!response.ok) {
            alert("City not found. ")
            return;
        }
        let data = await response.json();
        
        city.innerHTML = data.name;
        temperature.innerHTML = `Temp : ${data.main.temp}°C`;
        humidity.innerHTML = ` Humidity: ${data.main.humidity}%`;
        windspeed.innerHTML = `Wind Speed :${data.wind.speed}km/h`;

    }
    catch(error) {
        console.log("Error : ", error);
        alert("Error : ", error);

    };

};


searchBtn.addEventListener("click", () => {

    let cityName = searchBox.value;
    checkWeather(cityName);
});

searchBox.addEventListener("keypress", (event) => {
    if (event.key === "Enter") {
        checkWeather(searchBox.value);

    }
});