
let apikey="22c2d519c7fefc5dd8d12ee49f848b06";
let cityname;
let sunrise;
let sunset;
let currentTime;
let condition;
let weathertype;
let partofday;
let whichBG;
let windDirection;

document.getElementById("searchButton").addEventListener("click",()=>{

 cityname=document.getElementById("cityName").value.trim();
    getWeather(cityname,apikey);
});

document.getElementById("cityName").addEventListener("keydown",(event)=>{

    if(event.key=="Enter")
    {
     cityname=document.getElementById("cityName").value.trim();
    getWeather(cityname,apikey);
    }
});

setInterval(()=>{if(cityname){getWeather(cityname,apikey)}},300000);


async function getWeather(cityname,apikey)
{
    try{
        let response= await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityname}&units=metric&appid=${apikey}`);

        if(!response.ok)
        {
            throw new Error("city not found");
        }

        let data= await response.json();
        console.log(data);
        document.getElementById("city").textContent=`${cityname}`;

        document.getElementById("weatherStatus").textContent=`${data.weather[0].main}`;
        document.getElementById("temperature").textContent=`${Math.round(data.main.temp)}°C`;

        document.getElementById("H").textContent=`H:${Math.round(data.main.temp_max)}°C`;

        document.getElementById("L").textContent=`L:${Math.round(data.main.temp_min)}°C`;

         document.getElementById("slash").textContent=`|`;

        document.getElementById("feel-Like").textContent=`Feels like ${Math.round(data.main.feels_like)}°C`;

     

        document.getElementById("pressure").textContent=`Pressure`;
         let pc=document.createElement("div");
         pc.id="p";
         pc.textContent=`${data.main.pressure} hPa`;
         document.getElementById("pressure").appendChild(pc);


          document.getElementById("humidity").textContent=`Humidity`;
         let hc=document.createElement("div");
         hc.id="h";
         hc.textContent=`${data.main.humidity} %`;
         document.getElementById("humidity").appendChild(hc);



        windDirection=data.wind.deg;

       let which_dir=getWindDirection(windDirection);


          document.getElementById("wind").textContent=`Wind`;
         let wc=document.createElement("div");
         wc.id="w";
         wc.textContent=`${data.wind.speed}  ${which_dir}`;
         document.getElementById("wind").appendChild(wc);



         document.getElementById("sunrise").textContent=`Sunrise`;
         let sc=document.createElement("div");
         sc.id="s";
         sc.textContent=`${new Date((data.sys.sunrise)*1000).toLocaleTimeString()}`;
         document.getElementById("sunrise").appendChild(sc);


         document.getElementById("sunset").textContent=`Sunset`;
         let ssc=document.createElement("div");
         ssc.id="ss";
         ssc.textContent=`${new Date((data.sys.sunset)*1000).toLocaleTimeString()}`;
         document.getElementById("sunset").appendChild(ssc);



         document.getElementById("visibility").textContent=`Visibility`;
         let vc=document.createElement("div");
         vc.id="v";
         vc.textContent=`${data.visibility/1000} km`;
         document.getElementById("visibility").appendChild(vc);


        condition=data.weather[0].main;
        sunrise=data.sys.sunrise;
        sunset=data.sys.sunset;
        currentTime=data.dt;

        weathertype=getWeatherType(condition);
partofday=WhichPartOfTheDay(currentTime,sunrise,sunset);
whichBG=whichBg(weathertype,partofday);

let bg=document.getElementById("background");
bg.src=`weather-background/${whichBG}.mp4`;
bg.load();
bg.play();




    }
    catch(error)
    {
        console.log(error);
    }
}



function WhichPartOfTheDay(currentTime,sunrise,sunset)
{
    if(currentTime<sunrise || currentTime>sunset)
    {
        return "night";
    }
    else if(currentTime>=sunrise && currentTime<=sunrise+1800)
    {
        return "sunrise";
    }
    else if(currentTime>=sunset-1800 && currentTime<=sunset)
    {
        return "sunset";
    }
    return "day"
}

function getWeatherType(main) {
    if (main === "Clear") return "clear";
    if (main === "Clouds") return "clouds";
    if (main === "Rain" || main === "Drizzle") return "rain";
    if (main === "Thunderstorm") return "thunder";
    if (main === "Snow") return "snow";
    return "fog";
}

function whichBg(weathertype,partofday)
{
    if(weathertype=="clear" && partofday=="day")
    {
        return "day";
    }
    else if(weathertype=="clear" && partofday=="night")
    {
        return "night";
    }
    else if(weathertype=="fog")
    {
        return "fog";
    }
    else if(weathertype=="thunder")
    {
        return "thunderstorm";
    }
    else if(weathertype=="snow")
    {
        return "snow";
    }
    else if(weathertype=="clouds" && partofday=="day")
    {
        return "day";
    }
    else if(weathertype=="clouds" && partofday=="night")
    {
        return "night";
    }
    else if(weathertype=="rain")
    {
        return "rain";
    }
    else if(weathertype=="clear" && partofday=="sunrise")
    {
        return "sunrise";
    }
    else if(weathertype=="clouds" && partofday=="sunrise")
    {
        return "sunrise";
    }
    else if(weathertype=="clouds" && partofday=="sunset")
    {
        return "sunset";
    }
    else if(weathertype=="clear" && partofday=="sunset")
    {
        return "sunset";
    }
}


    
        function getWindDirection(deg) {
    if (deg >= 337.5 || deg < 22.5) return "N";
    if (deg < 67.5) return "NE";
    if (deg < 112.5) return "E";
    if (deg < 157.5) return "SE";
    if (deg < 202.5) return "S";
    if (deg < 247.5) return "SW";
    if (deg < 292.5) return "W";
    return "NW";
        }
    


     



