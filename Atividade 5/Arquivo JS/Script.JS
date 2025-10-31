
function appendValue(value) {
    document.getElementById('visor').value += value;
}

function clearDisplay() {
    document.getElementById('visor').value = '';
}

function calculateResult(){
  document.getElementById('visor').value = eval(document.getElementById('visor').value);
}