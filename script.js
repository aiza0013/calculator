let inputBox = document.getElementById('inputBox');
let buttons = document.querySelectorAll('button');
let string = '';

buttons.forEach((element) => {
  element.addEventListener('click', (b) => {
    if (b.target.innerText === '=') {
      try {
        string = String(eval(string));
        inputBox.value = string;
      } catch (error) {
        inputBox.value = 'Error';
        string = '';
      }
    } else if (b.target.innerText === 'AC') {
      string = '';
      inputBox.value = string;
    } else if (b.target.innerText === 'DEL') {
      if (string.length > 0) {
        string = string.substring(0, string.length - 1);
        inputBox.value = string;
      }
    } else {
      string += b.target.innerText;
      inputBox.value = string;
    }
  });
});