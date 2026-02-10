let  hoursBox = document.getElementById("hours_time");
let  minutesBox = document.getElementById("minute_time");
let  secondsBox = document.getElementById("second_time");

setInterval(() => {
    let  date = new Date();

    let hours_time = date.getHours();
    let minute_time = date.getMinutes();
    let second_time = date.getSeconds();

    hoursBox.innerText=hours_time<10?"0"+hours_time:hours_time;
    minutesBox.innerText=minute_time<10?"0"+minute_time:minute_time;
    secondsBox.innerText=second_time<10?"0"+second_time:second_time;

}, 1000);
