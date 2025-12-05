var buttons=document.querySelectorAll(".btn");
var display=document.querySelector(".display-Area");
buttons.forEach( function(btn) {
    btn.onclick = function () {
        if(display.textContent === "0") display.textContent = "";
        display.textContent += btn.textContent;}  
});

document.getElementById("equal").addEventListener("click", code1);

function code1(){ display.textContent = eval(display.textContent)}; 

document.getElementById("clear").addEventListener("click", code2);

function code2(){display.textContent = "0"};

document.getElementById("delete").addEventListener("click", code3);
  function code3(){ display.textContent = display.textContent.substring(0, display.textContent.length - 1)
  };