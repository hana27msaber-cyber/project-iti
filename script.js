const calculatorContainer = document.getElementById('calculator-container');
const displayArea = document.getElementById("display_area");

calculatorContainer.addEventListener('click',e => {
    
 if(e.target.nodeName === "BUTTON"){
    switch ( e.target.textContent){
        case "c":
            clear();
            break;
            case "DEL":
                deleteOneValue();
                break;
                case "=":
                    evaluate();
                    break;
                    default:
                        addToDisplayArea(e.target.textContent);
}
 }
});
function clear() {
displayArea.textContent = "";
}
function deleteOneValue() {
  displayArea.textContent = displayArea.textContent.slice(0, -1);
}
function addToDisplayArea(value){
    displayArea.textContent =displayArea.textContent + value;

}
function evaluate() {
  try {
    displayArea.textContent = eval(displayArea.textContent);
  } catch {
    displayArea.textContent = "Error";
  }
}
