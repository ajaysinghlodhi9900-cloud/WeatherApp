const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");

searchBtn.addEventListener("click", async function () {

    const city = cityInput.value.trim();

    if (city === "") {
        alert("Please enter a city name");
        return;
    }

        await getCoordinates(city);


});
fetch("https://api.open-meteo.com/v1/forecast?latitude=23.2599&longitude=77.4126&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto&utm_source=chatgpt.com")
// .then(response =>response.json())
// .then(data =>{
//     console.log(data);
// })
// .catch(error =>{
// console.log(error);
// });
async function getCoordinates(city) {

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=1&language=en&format=json`;

    const response = await fetch(url);

    const data = await response.json();

    console.log(data);
}