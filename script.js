

// Wait until the DOM is ready
//https://api.openweathermap.org/data/2.5/weather?q={city name}&appid={API key}

document.addEventListener('DOMContentLoaded', () => {
    const button = document.getElementById('city-button');
    // Replace with your actual API key
    const api_key= "2e53cc0f25132779b6c18e3079f797ef";
    const api_url = 'https://api.openweathermap.org/data/2.5/weather';
 

    
    button.addEventListener('click', () => {
         // Stops page reload if inside a form
 
        const cityInput = document.getElementById('city').value;

        if (!cityInput) {
            alert("Please enter a city name!");
            return;
        }

       getWeatherData(cityInput);
        //
        // Call your API here

    });



    function getWeatherData(city) {
        const url = `${api_url}?q=${city}&appid=${api_key}`;

        fetch(url)
            .then(response => {
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                return response.json();
            })
            .then(data => {
                console.log("Weather data:", data);  // console log is used for debugging
                outputData(data)
                
                
            })
            .catch(error => {
                console.error('There has been a problem with your fetch operation:', error);
            });
    }


    function outputData(data){
        const output = document.getElementById('weather-result');
        output.innerHTML = data.name + ', ' + data.sys.country + '<br>' +
            'Temperature: ' + (data.main.temp - 273.15).toFixed(2) + ' °C<br>' +
            'Weather: ' + data.weather[0].description + '<br>' ;     
    }


    


}); 
