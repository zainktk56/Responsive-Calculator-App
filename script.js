const getcaldisplay=document.getElementById("calDisplay");

function appendtoDisplay(input){
    getcaldisplay.value += input;
}

function cleardisplay(){
    getcaldisplay.value="";
}

function calculate(){
    getcaldisplay.value = eval(getcaldisplay.value);
}


