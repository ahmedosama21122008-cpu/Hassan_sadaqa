$(document).ready(function(){

alert("ادعو لحسن بالمغفرة والرحمة 🤲");

let counter = 0;

$(".tasbeeh-btn").click(function(){

counter++;

$("#counter").text(counter);

});


$(".reset-btn").click(function(){

counter = 0;

$("#counter").text(counter);

});

});