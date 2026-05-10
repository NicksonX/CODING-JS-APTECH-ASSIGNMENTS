const result = document.querySelector("#result");
const btnCalc = document.querySelector("#btn_calculate");

function addTwo(a,b){
    return a + b;
    return a - b;
    return a * b;
    return a / b;
}

btnCalc.addEventListener("click",()=>{
    let amount1 = Number(document.querySelector("#amount1").value);
    let amount2 = Number(document.querySelector("#amount2").value);
    let operator = document.querySelector("#dropdown").value;
    let display = document.querySelector("#result");

    let result;

    if (operator === "+") {
    result = amount1 + amount2;
    } else if (operator === "-") {
    result = amount1 - amount2;
    } else if (operator === "*") {
    result = amount1 * amount2;
    } else if (operator === "/") {
    result = amount1 / amount2;
    } else {

    display.innerHTML = "Please select a valid operator";
    return;
    
    }

display.innerHTML = `<b>${amount1} ${operator} ${amount2} = ${result}</b>`;
});