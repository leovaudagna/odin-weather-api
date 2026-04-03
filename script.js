let url = 'https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/San%20Jeronimo%20Norte?unitGroup=metric&key=YQC6FY7M4K83AW58YNZWZQAM7';
let lugar = document.getElementById('title');

//hoy
let hoy = document.getElementById('hoy');
let mañana = document.getElementById('mañana');
let pasado = document.getElementById('pasado');

let diasHTML = document.getElementsByClassName('clima-container').item(0);
let diasArray = Array.from(diasHTML.children);

fetch(url)
    .then(function(response) { 
        return response = response.json();    
    })
    .then(function (response){
        lugar.innerHTML = (response.address !== undefined) ? response.address : 'Error en el servidor';
        
        diasArray.forEach( dia => {
            renderImg(dia, response);
            renderTemp(dia, response);
            renderFecha(dia, response);
        })
    })

    function renderImg(dia, data){
        let diaImg = dia.children[1];
        let dataIconUrl = data.days[dia.dataset.id].icon;  
        switch(dataIconUrl){
            case 'snow':
                diaImg.src = './assets/snow.svg';
                break;
            case 'rain':
                diaImg.src = './assets/rain.svg';
                break;
            case 'fog':
                diaImg.src = './assets/fog.svg';
                break;
            case 'wind':
                diaImg.src = './assets/wind.svg';
                break;
            case 'cloudy':
                diaImg.src = './assets/cloudy.svg';
                break;
            case 'partly-cloudy-day':
                diaImg.src = './assets/partly-cloudy-day.svg';
                break;
            case 'partly-cloudy-night':
                diaImg.src = './assets/partly-cloudy-night.svg';
                break;
            case 'clear-day':
                diaImg.src = './assets/clear-day.svg';
                break;
            case 'clear-night':
                diaImg.src = './assets/clear-night.svg';
                break;
            default:
                // diaImg.src = './assets/snow.svg';
                break;
        }
    }

    function renderTemp(dia, data){          
        dia.children[2].children[0].innerText += ` ${data.days[dia.dataset.id].tempmax} °C`;
        dia.children[2].children[1].innerText += ` ${data.days[dia.dataset.id].tempmin} °C`;
    }

    function renderFecha(dia, data){          
        let diaUrl = new Date(data.days[dia.dataset.id].datetime).getDay() + 1;
        let fechaUrl = new Date(data.days[dia.dataset.id].datetime).getDate() + 1;
        let diaTexto = '';        
        switch(diaUrl){            
            case 1:
                diaTexto = 'Lunes';
                break;
            case 2:
                diaTexto = 'Martes';
                break;
            case 3:
                diaTexto = 'Miércoles';
                break;
            case 4:
                diaTexto = 'Jueves';
                break;
            case 5:
                diaTexto = 'Viernes';
                break;
            case 6:
                diaTexto = 'Sábado';
                break;
            case 7:
                diaTexto = 'Domingo';
                break;    
            default:
                diaTexto = 'Error';            
        }
        
        dia.children[0].innerText = `${diaTexto} ${fechaUrl}`;
        document.getElementById('hoy').children[0].innerText = `HOY\nTemperatura Actual: ${data.days[0].temp} °C`;

    }
    