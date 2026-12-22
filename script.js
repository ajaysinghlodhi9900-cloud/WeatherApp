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
fetch("const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&timezone=auto`;")
// .then(response =>response.json())
// .then(data =>{
//     console.log(data);
// })
// .catch(error =>{
// console.log(error);
// });
async function getCoordinates(city) {

    const url =  `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    const data = await response.json();
     if (!data.results || data.results.length === 0) {
        alert("City not found!");
        return;
    }

    const latitude = data.results[0].latitude;
    const longitude = data.results[0].longitude;

    console.log("city :",data.results[0].name);
    console.log("latitude:",latitude);
    console.log("longtitude",longitude);
}