
const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");

let firstNumber = null;
let operator = null;
let shouldResetDisplay = false;

function calculate(a, op, b) {
    a = Number(a);
    b = Number(b);

    switch(op){
        case "+": return a + b;
        case "-": return a - b;
        case "/": return b === 0 ? "Error" : a/b;
        case "*": return a * b;
        default: return b;
    }
}


buttons.forEach(button => {
    button.addEventListener("click", ()=>{ 
        const value = button.textContent;

        if(!isNaN(value)){
            handleNumber(value)
        }else if(["+","-","*","/"].includes(value)){
            handleOperator(value);
        }else if(value === "C"){
            ClearCalculator();
        }else if(value === "="){
            handleEquals();
        }else if(value === "."){
            handleDecimal();
        }
    });
});

function handleNumber(number){
    if(display.value === 0 || shouldResetDisplay){
        display.value = number;
        shouldResetDisplay = false;
    }else{
            display.value += number;
        };
    };

function ClearCalculator(){
    display.value = "0";
    firstNumber = null;
    secondNumber = null;
    operator = null;
    shouldResetDisplay = False;
}

function handleOperator(op){
    if(operator !== null){
        const result = calculate(firstNumber, operator, display.value);
        display.value = result;
        firstNumber = result;
    } else{
        firstNumber = display.value;
    }

    operator = op;
    shouldResetDisplay = true;
}

function handleEquals(){
    if (operator === null)return;

    const result = calculate(firstNumber, operator, display.value);
    display.value = result;

    operator = null;
    firstNumber = null;
    shouldResetDisplay = true;
}

function handleDecimal(){
    if(shouldResetDisplay){
        display.value = "0.";
        shouldResetDisplay = false;
        return;
    }
    if(!display.value.includes(".")){
        display.value += ".";
    }
}

