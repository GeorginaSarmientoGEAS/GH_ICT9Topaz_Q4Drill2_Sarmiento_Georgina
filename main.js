function heat_index() {
     let temperature = Number(document.getElementById('temperature').value);
     let humidity = Number(document.getElementById('humidity').value);
     let heat_index = temperature + (0.33 * humidity) - 4;

    switch (true) {
        case (heat_index <= 27):
            window.alert('Comfortable / Cool');
            break;
        case (heat_index >= 28 && heat_index <= 32):
            window.alert('Warm');
            break;
        case (heat_index >= 33 && heat_index <= 37):
            window.alert('Hot');
            break;
        case (heat_index >= 38 && heat_index <= 41):
            window.alert('Very hot / Caution');
            break;
        case (heat_index > 42):
            window.alert('Extreme heat / Danger');
            break;
    }
}

function show_guide() {
    document.getElementById('show').innerHTML = 'Input the temperature (°C) and humidity (%), then click Check to see the Heat Index and its status.'
}