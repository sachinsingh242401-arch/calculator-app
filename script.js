const num = document.querySelectorAll('.number')
const operator = document.querySelectorAll('.operator')
const display = document.querySelector('#display')
const equal = document.querySelector('#equals')
const allClear = document.querySelector('#on')
const cut = document.querySelector('#clear')
const percent = document.querySelector('#percentage')
let num1 = 0
let num2 = 0
let result = 0
let oper = ''
let count = 0
num.forEach((item) => {
    item.addEventListener('click', () => {
        display.innerHTML += item.innerHTML
    })
})
operator.forEach((item) => {
    item.addEventListener('click', () => {

        num1 = Number(display.innerHTML)
        oper = item.innerHTML
        console.log('num1', num1)
        console.log('operator', oper)
        display.innerHTML = ''
    })
})
equal.addEventListener('click', () => {
    num2 = Number(display.innerHTML)
    console.log('num2', num2)

    if (oper === '+') {
        result = num1 + num2
        display.innerHTML = result
    }
    if (oper === '-') {

        result = num1 - num2
        display.innerHTML = result
    }
    if (oper === 'x') {
        result = num1 * num2
        display.innerHTML = result
    }
    if (oper === '/') {
        result = num1 / num2
        display.innerHTML = result
    }
})
allClear.addEventListener('click', () => {
    display.innerHTML = ''
})
cut.addEventListener('click', () => {
    display.innerHTML = display.innerHTML.slice(0, -1)
})
percent.addEventListener('click', () => {
    display.innerHTML = Number(display.innerHTML) / 100

})
