// You can get your API key at https://home.openweathermap.org/api_keys
const weather_APIKEY = "";


export async function getWeather(city) {
    let response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${weather_APIKEY}&units=metric`);
    let data = await response.json();

    return data;
}

export async function getCity() {
    try {
        let response = await fetch("http://ip-api.com/json/");
        let data = await response.json();

        return data.city;
    } catch {
        return "Moscow";
    }
}
