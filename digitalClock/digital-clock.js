function timeDisplay(){
    let date = new Date();
    let hours = date.getHours().toString().padStart(2, 0);
    let amPm = hours > 12 ? 'PM' : 'AM';
    let minute = date.getMinutes().toString().padStart(2, 0);
    let seconds = date.getSeconds().toString().padStart(2, 0);
    let clockText = `${hours} : ${minute} : ${seconds} ${amPm}`;
    let clockDisplay = document.querySelector('.clock');


    clockDisplay.textContent = clockText;

}

setInterval(timeDisplay, 1000)