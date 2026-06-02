async function getwether() {
    let city = document.getElementById("city").value;
    let respons = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${city}`);
    let data = await respons.json();
    console.log(data);


    let long = data.results[0].longitude;
    let lat = data.results[0].latitude;


    console.log(long ,lat);

    let weather = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${long}&current=temperature_2m,wind_speed_10m,precipitation`);

    let weatherdate = await weather.json();
    console.log(weatherdate.current.temperature_2m + weatherdate.current_units.temperature_2m
);
    console.log(weatherdate);
    

    
    document.getElementById("result").innerHTML = weatherdate.current.temperature_2m + weatherdate.current_units.temperature_2m;
}
