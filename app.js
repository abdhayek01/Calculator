const display = document.getElementById('display');
const pad = document.getElementById('pad');

let first = null;
let op = null;
let shouldRest = false;

function resetDisplay(){
  display.textContent = '0';
}
resetDisplay();

function format(num){
  if (num === 'Error') return num;
  const str = String(num);
  return str.length > 12 ? Number(num).toPrecision(12) : str;
}

function compute(a, oper, b){
  if (oper === '/' && b === 0) return 'Error';  
  switch(oper){
    case '+': return a + b;
    case '-': return a - b;
    case '*': return a * b;
    case '/': return a / b;
    default : return b;
  }
}

function writeNumber(n){
  if (display.textContent === '0' || shouldRest){
    display.textContent = n;
    shouldRest = false;
  } else {
    display.textContent += n;
  }
}

function writeDot(){
  if (shouldRest){
    display.textContent = '0';
    shouldRest = false;
  }
  if (!display.textContent.includes('.')){
    display.textContent += '.';
  }
}

function clearAll(){
  resetDisplay();
  first = null;
  op = null;
  shouldRest = false;
}

pad.addEventListener('click', (e)=>{
  const btn = e.target.closest('button');
  if(!btn) return;

  if (btn.dataset.num !== undefined){
    return writeNumber(btn.dataset.num);
  }

  if (btn.dataset.dot !== undefined){
    return writeDot();
  }

  if (btn.dataset.action === 'clear'){
    return clearAll();
  }

  if (btn.dataset.op){
    const curr = parseFloat(display.textContent);

    if (first === null){
      first = curr; 
    } else if (!shouldRest && op){
      first = compute(first, op, curr);
      display.textContent = format(first);
    }

    op = btn.dataset.op;  
    shouldRest = true;   
    return;
  }

  if (btn.dataset.action === 'equals'){
    if (op === null) return;
    const second = parseFloat(display.textContent);
    const result = compute(first, op, second);
    display.textContent = format(result);

    first = (result === 'Error') ? null : result; 
    op = null;
    shouldRest = true;
    return;
  }
});

