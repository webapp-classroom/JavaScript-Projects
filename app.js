const currentDateElement = document.querySelector('#currentDate');

const currentTimeElement = document.querySelector('#currentTime');

function showDateAndTime() {

    const currentDate = new Date();

    currentDateElement.innerHTML =
        currentDate.toLocaleDateString();
    
    currentTimeElement.innerHTML =
        currentDate.toLocaleTimeString();mn
}
showDateAndTime();


setInterval(showDateAndTime, 1000);


const date = document.querySelector('#date');
const selectedDate = document.querySelector('#selectedDate');

function getDateFromInput() {
   
    if (date.value === '') {
      

        selectedDate.innerHTML = 'Please select a date';      
        return;
    }
    
    const userDate = new Date(date.value + 'T00:00:00');
    

    selectedDate.innerHTML =
        userDate.toLocaleDateString();
}
