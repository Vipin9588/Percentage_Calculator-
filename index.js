const range = document.getElementById('range');
const percentage = document.getElementById('Percentage');
const result = document.getElementById('resultBox');

function rangeFun() {
  percentage.innerText = range.value + "%";
  return range.value;
}

function buttonFun() {
  let x = document.getElementById('numberInput');
  result.innerText = `${(x.value * range.value) / 100}`;
}
