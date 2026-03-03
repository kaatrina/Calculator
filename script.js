function calculateSum(a, b) {
  return a + b;
}

function calculateDifference(a, b) {
  return a - b;
}

function calculateMultiply(a, b) {
  return a * b;
}

function calculateDivision(a, b) {
  return a / b;
}

let number1 = "";
let number2 = "";
let operator = "";
let justCalculated = false;
let count = 0;

function operate(num1, num2, operator) {
  if (operator === "+") {
    return calculateSum(num1, num2);
  } else if (operator === "-") {
    return calculateDifference(num1, num2);
  } else if (operator === "×") {
    return calculateMultiply(num1, num2);
  } else if (operator === "÷") {
    return calculateDivision(num1, num2);
  }
}

const display = document.querySelector("p");
const buttons = document.querySelectorAll(".btn");

display.textContent = "";

console.log(buttons);

buttons.forEach(function (button) {
  button.addEventListener("click", function () {
    if (button === buttons[3]) {
      if (justCalculated && operator === "") {
        number1 = "7";
        display.textContent = "7";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "7";
        number1 += "7";
      } else if (operator.length > 0) {
        display.textContent += "7";
        number2 += "7";
      } else {
        number1 += "7";
      }
    } else if (button === buttons[4]) {
      if (justCalculated && operator === "") {
        number1 = "8";
        display.textContent = "8";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "8";

        number1 += "8";
      } else if (operator.length > 0) {
        display.textContent += "8";
        number2 += "8";
      } else {
        number1 += "8";
      }
    } else if (button === buttons[5]) {
      if (justCalculated && operator === "") {
        number1 = "9";
        display.textContent = "9";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "9";

        number1 += "9";
      } else if (operator.length > 0) {
        display.textContent += "9";
        number2 += "9";
      } else {
        number1 += "9";
      }
    } else if (button === buttons[7]) {
      if (justCalculated && operator === "") {
        number1 = "4";
        display.textContent = "4";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "4";

        number1 += "4";
      } else if (operator.length > 0) {
        display.textContent += "4";
        number2 += "4";
      } else {
        number1 += "4";
      }
    } else if (button === buttons[8]) {
      if (justCalculated && operator === "") {
        number1 = "5";
        display.textContent = "5";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "5";

        number1 += "5";
      } else if (operator.length > 0) {
        display.textContent += "5";
        number2 += "5";
      } else {
        number1 += "5";
      }
    } else if (button === buttons[9]) {
      if (justCalculated && operator === "") {
        number1 = "6";
        display.textContent = "6";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "6";

        number1 += "6";
      } else if (operator.length > 0) {
        display.textContent += "6";
        number2 += "6";
      } else {
        number1 += "6";
      }
    } else if (button === buttons[11]) {
      if (justCalculated && operator === "") {
        number1 = "1";
        display.textContent = "1";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "1";

        number1 += "1";
      } else if (operator.length > 0) {
        display.textContent += "1";
        number2 += "1";
      } else {
        number1 += "1";
      }
    } else if (button === buttons[12]) {
      if (justCalculated && operator === "") {
        number1 = "2";
        display.textContent = "2";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "2";

        number1 += "2";
      } else if (operator.length > 0) {
        display.textContent += "2";
        number2 += "2";
      } else {
        number1 += "2";
      }
    } else if (button === buttons[13]) {
      if (justCalculated && operator === "") {
        number1 = "3";
        display.textContent = "3";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "3";

        number1 += "3";
      } else if (operator.length > 0) {
        display.textContent += "3";
        number2 += "3";
      } else {
        number1 += "3";
      }
    } else if (button === buttons[15]) {
      if (justCalculated && operator === "") {
        number1 = "0";
        display.textContent = "0";
        justCalculated = false;
      } else if (operator === "") {
        display.textContent += "0";

        number1 += "0";
      } else if (operator.length > 0) {
        display.textContent += "0";
        number2 += "0";
      } else {
        number1 += "0";
      }
    } else if (button === buttons[1]) {
      number1 = "";
      number2 = "";
      operator = "";
      display.textContent = "";
    } else if (button === buttons[0]) {
      if (display.textContent.length > 0) {
        display.textContent = display.textContent.slice(0, -1);

        if (operator !== "") {
          number2 = number2.slice(0, -1);
        } else {
          number1 = number1.slice(0, -1);
        }
      }
      if (display.textContent === "") {
        number1 = number2 = operator = "";
      }
    } else if (button === buttons[2]) {
      if (number2 !== "") {
        console.log(number1, number2);
        number1 = String(operate(Number(number1), Number(number2), operator));
        number2 = "";
        display.textContent = number1 + "÷";
        operator = "÷";
      } else if (operator.length > 0) {
        display.textContent = display.textContent.slice(0, -1);
        display.textContent += "÷";
        operator = "÷";
      } else {
        display.textContent += "÷";
        operator = "÷";
      }
    } else if (button === buttons[6]) {
      if (number2 !== "") {
        console.log(number1, number2);
        number1 = String(operate(Number(number1), Number(number2), operator));
        number2 = "";
        display.textContent = number1 + "×";
        operator = "×";
      } else if (operator.length > 0) {
        display.textContent = display.textContent.slice(0, -1);
        display.textContent += "×";
        operator = "×";
      } else {
        display.textContent += "×";
        operator = "×";
      }
    } else if (button === buttons[10]) {
      if (number2 !== "") {
        console.log(number1, number2);
        number1 = String(operate(Number(number1), Number(number2), operator));
        number2 = "";
        display.textContent = number1 + "-";
        operator = "-";
      } else if (operator.length > 0) {
        display.textContent = display.textContent.slice(0, -1);
        display.textContent += "-";
        operator = "-";
      } else {
        display.textContent += "-";
        operator = "-";
      }
    } else if (button === buttons[14]) {
      if (number2 !== "") {
        console.log(number1, number2);
        number1 = String(operate(Number(number1), Number(number2), operator));
        number2 = "";
        display.textContent = number1 + "+";
        operator = "+";
      } else if (operator.length > 0) {
        display.textContent = display.textContent.slice(0, -1);
        display.textContent += "+";
        operator = "+";
      } else {
        display.textContent += "+";
        operator = "+";
      }
    } else if (button === buttons[17]) {
      if (number1.length > 0 && number2.length > 0) {
        let result;
        if (operator === "÷" && Number(number2) === 0) {
          alert(
            "Эй! Ты же самый умный парень на свете, на ноль делить нельзя!",
          );
          display.textContent = ''
          number1 = "";
          number2 = "";
          operator = "";
          return;
        }

        result = operate(Number(number1), Number(number2), operator);

        display.textContent = parseFloat(result.toFixed(10));

        console.log(number1, number2);
        number1 = String(parseFloat(result.toFixed(10)));
        number2 = "";
        operator = "";
        justCalculated = true;
        count += 1;
      }
    } else if (button === buttons[16]) {
      if (justCalculated && operator === "") {
        return
       } else if (operator === "") {
        display.textContent += ".";

        number1 += ".";
      } else if (operator.length > 0 && number2 !== '') {
        display.textContent += ".";
        number2 += ".";
      }

      
    }
  });
});

console.log(count)