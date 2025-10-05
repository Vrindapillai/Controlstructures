// Helper function to get input values
function getValues() {
  let n1 = document.getElementById("num1").value;
  let n2 = document.getElementById("num2").value;
  return [n1, n2];
}

// Show Operators
function showOperators() {
  let [n1, n2] = getValues();
  let a = Number(n1);
  let b = Number(n2);
  let out = `Operators Demo:
${a} + ${b} = ${a + b}
${a} - ${b} = ${a - b}
${a} * ${b} = ${a * b}
${a} / ${b} = ${a / b}
${a} % ${b} = ${a % b}
${a} > ${b} = ${a > b}
${a} < ${b} = ${a < b}
${a} == ${b} = ${a == b}
${a} === ${b} = ${a === b}`;
  document.getElementById("output").innerText = out;
}

// Show Control Structures
function showControl() {
  let [n1, n2] = getValues();
  let a = Number(n1);
  let b = Number(n2);
  let out = "Control Structures Demo:\n";

  // if-else
  if (a > b) {
    out += `${a} is greater than ${b}\n`;
  } else if (a < b) {
    out += `${a} is smaller than ${b}\n`;
  } else {
    out += `${a} and ${b} are equal\n`;
  }

  // for loop
  out += `\nFor loop (1 to ${a}): `;
  for (let i = 1; i <= a; i++) {
    out += i + " ";
  }

  // while loop
  out += `\n\nWhile loop (count down from ${b}): `;
  let j = b;
  while (j > 0 && j >= b - 5) {
    out += j + " ";
    j--;
  }

  document.getElementById("output").innerText = out;
}

// Show Functions
function multiply(x, y) {
  return x * y;
}
function showFunction() {
  let [n1, n2] = getValues();
  let a = Number(n1);
  let b = Number(n2);
  let result = multiply(a, b);
  let out = `Functions Demo:
multiply(${a}, ${b}) = ${result}`;
  document.getElementById("output").innerText = out;
}

// Show Type Conversions
function showTypeConversions() {
  let [n1, n2] = getValues();
  let out = `Type Conversions Demo:
String to Number: Number("${n1}") = ${Number(n1)}
Number to String: String(${n2}) = "${String(n2)}"
ParseInt("123.45") = ${parseInt("123.45")}
ParseFloat("123.45") = ${parseFloat("123.45")}
Boolean(0) = ${Boolean(0)}, Boolean(10) = ${Boolean(10)}`;
  document.getElementById("output").innerText = out;
}

// Clear Output
function clearOutput() {
  document.getElementById("output").innerText = "";
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
}
