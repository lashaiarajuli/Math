// first Div ------------ Simple Calculator ---------- Simple Calculator ------- Simple Calculator ------- Simple Calculator ---------
// first Div ------------ Simple Calculator ---------- Simple Calculator ------- Simple Calculator ------- Simple Calculator ---------
// first Div ------------ Simple Calculator ---------- Simple Calculator ------- Simple Calculator ------- Simple Calculator ---------

const equal = document.querySelectorAll('.equal')
const result = document.querySelectorAll('.result');

// addition -------------------------------------------------------

equal[0].addEventListener('click', () => {
    let first = document.getElementById('add-first').value;
    let second = document.getElementById('add-second').value;

    let sum = Number(first) + Number(second);


    if (first == '') {
        result[0].innerHTML = '';
    } else if (second == '') {
        result[0].innerHTML = '';
    } else {
        result[0].innerHTML = sum;
    }
})

// subtraction ----------------------------------------------------

equal[1].addEventListener('click', () => {
    let first = document.getElementById('sub-first').value;
    let second = document.getElementById('sub-second').value;

    let sum = Number(first) - Number(second);

    if (first == '') {
        result[1].innerHTML = '';
    } else if (second == '') {
        result[1].innerHTML = '';
    } else {
        result[1].innerHTML = sum;
    }
})

// multiplication -------------------------------------------------

equal[2].addEventListener('click', () => {
    let first = document.getElementById('mul-first').value;
    let second = document.getElementById('mul-second').value;

    let sum = Number(first) * Number(second);

    if (first == '') {
        result[2].innerHTML = '';
    } else if (second == '') {
        result[2].innerHTML = '';
    } else {
        result[2].innerHTML = sum;
    }
})

// division ---------------------------------------------------------

equal[3].addEventListener('click', () => {
    let first = document.getElementById('div-first').value;
    let second = document.getElementById('div-second').value;

    let sum = Number(first) / Number(second);

    if (first == '') {
        result[3].innerHTML = '';
    } else if (second == '') {
        result[3].innerHTML = '';
    } else {
        result[3].innerHTML = sum;
    }


})


// second Div ---------- Squaring a number ---------- Squaring a number ------- Squaring a number ------- Squaring a number ---------
// second Div ---------- Squaring a number ---------- Squaring a number ------- Squaring a number ------- Squaring a number ---------
// second Div ---------- Squaring a number ---------- Squaring a number ------- Squaring a number ------- Squaring a number ---------

const squarB = document.getElementById('squar-but');
const squ_res = document.getElementById('result');


squarB.addEventListener('click', () => {
    let squar = document.getElementById('squar-in').value;
    let sum = squar * squar;

    if (squar == '', '0') {
        squ_res.innerHTML = '';
    }

    if (squar > 0) {
        squ_res.innerHTML = sum;
    }

});

squarB.addEventListener('mousedown', () => {
    squarB.style.backgroundColor = '#73a942';
});

squarB.addEventListener('mouseup', () => {
    squarB.style.backgroundColor = '#2b610484';
});

// third Div -------------------------- Random Number ---------------------- Random Number-----------------------Random Number-------
// third Div -------------------------- Random Number ---------------------- Random Number-----------------------Random Number-------
// third Div -------------------------- Random Number ---------------------- Random Number-----------------------Random Number-------


const thirdButton = document.getElementById('third-button');
const thirdResult = document.getElementById('third-result');



thirdButton.addEventListener('click', doSomething);

function doSomething(min, max) {
    let thirdFirstInput = parseFloat(document.getElementById('third-first-input').value);
    let thirdSecondInput = parseFloat(document.getElementById('third-second-input').value);

    min = thirdFirstInput;
    max = thirdSecondInput;

    thirdResult.innerHTML = Math.floor(Math.random() * (max - min + 1)) + min;


    if (isNaN(min) || isNaN(max)) {
        thirdResult.innerHTML = '';
        return;
    }

}

thirdButton.addEventListener('mousedown', () => {
    thirdButton.style.backgroundColor = '#73a942';
});

thirdButton.addEventListener('mouseup', () => {
    thirdButton.style.backgroundColor = '#2b610484';
});





// fourth Div ---------------- Number Exponentiation -------------- Number Exponentiation---------------Number Exponentiation-------
// fourth Div ---------------- Number Exponentiation -------------- Number Exponentiation---------------Number Exponentiation-------
// fourth Div ---------------- Number Exponentiation -------------- Number Exponentiation---------------Number Exponentiation-------

const fourResult = document.getElementById('fourth-result');
const fourEqual = document.querySelector('.fourthEq');

fourEqual.addEventListener('click', () => {
    let fourFirstIn = document.getElementById('ffi').value;
    let fourSecondIn = document.getElementById('fsi').value;

    let result = Math.pow(Number(fourFirstIn), Number(fourSecondIn));

    fourResult.innerHTML = result;

    if (fourFirstIn == '') {
        fourResult.innerHTML = '';
    } else if (fourSecondIn == '') {
        fourResult.innerHTML = '';
    } else if (fourFirstIn == '0') {
        fourResult.innerHTML = '';
    } else if (fourSecondIn == '0') {
        fourResult.innerHTML = '';
    }
})


// fifth Div ----------------Number Square Root --------------Number Square Root---------------Number Square Root-------
// fifth Div ----------------Number Square Root --------------Number Square Root---------------Number Square Root-------
// fifth Div ----------------Number Square Root --------------Number Square Root---------------Number Square Root-------

const fifthButton = document.getElementById('fifth-but');
const fifthResult = document.querySelector('.fifth-result');


fifthButton.addEventListener('click', () => {
    let squar = document.getElementById('fifth-input').value;
    let sum = Math.sqrt(squar);



    if (squar == '', '0') {
        fifthResult.innerHTML = '';
    }
    if (squar > 0) {
        fifthResult.innerHTML = sum;
    }
});

fifthButton.addEventListener('mousedown', () => {
    fifthButton.style.backgroundColor = '#73a942';
});

fifthButton.addEventListener('mouseup', () => {
    fifthButton.style.backgroundColor = '#2b610484';
});


// sixth Div --------------------------Percentage -----------------------------------------Percentage----------------------------------Percentage----------
// sixth Div --------------------------Percentage -----------------------------------------Percentage----------------------------------Percentage----------
// sixth Div --------------------------Percentage -----------------------------------------Percentage----------------------------------Percentage----------


const sixthEqual = document.getElementById('sixthEqual');
const sixthResult = document.getElementById('sixthResult');

sixthEqual.addEventListener('click', () => {
    let sixthNumberInput = parseFloat(document.getElementById('sixthNumberInput').value);
    let sixthPercentInput = parseFloat(document.getElementById('sixthPercentInput').value);

    sixthResult.innerHTML = sixthNumberInput * sixthPercentInput / 100;

    if (isNaN(sixthNumberInput) || isNaN(sixthPercentInput)) {
        sixthResult.innerHTML = '';
        return;
    }


})

