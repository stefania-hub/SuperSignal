class MeteoService{
    constructor(){
        this.url = "https://api.open-meteo.com/v1/forecast?latitude=45.4642&longitude=9.1900&hourly=temperature_2m,relativehumidity_2m,precipitation_probability,rain,showers,snowfall,weathercode,windspeed_10m,winddirection_10m&daily=temperature_2m_max,temperature_2m_min,precipitation_sum,rain_sum,showers_sum,snowfall_sum,precipitation_hours,windspeed_10m_max,winddirection_10m_dominant&current_weather=true&timezone=auto";
}
getTemperature(){
    return fetch(this.url)
    .then(response => response.json())
    .then(data => {
        const temperature = data.current_weather.temperature;
       
        for (let i = 0; i < data.hourly.time.length; i++) {
            console.log("Temperature at " + data.hourly.time[i] + ": " + data.hourly.temperature_2m[i] + "°C");
            temperature.push{(time, temp)}
        }
        console.log("Temperature:", temperature);
    })
    .catch(error => {
        console.error("Error nella richiesta:", error);
        throw error;
    });
}