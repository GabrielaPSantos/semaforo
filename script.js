const img = document.getElementById('img')
const buttons = document.getElementById('buttons')
let colorIndex = 0
let intervalId = null

const trafficLight = ( event ) => {
    stopAutomatic()
    turnOn[event.target.id]()
}

const nextIndex = () =>  colorIndex = colorIndex < 2 ? ++colorIndex : 0 // função ternária

    /* if (colorIndex < 2) {
    colorIndex++
    } else {
        colorIndex = 0 
    }
    */

const changecolor = () => {
    const cores = ['red', 'yellow', 'green']
    const color = cores[colorIndex] // chamar função de forma dinamica
    turnOn[color]()
    nextIndex()
}

const stopAutomatic = () => {
    clearInterval ( intervalId )
}

const turnOn = {  //objeto literal - função dentro de objeto
    'red': () => img.src =  './img/vermelho.png',
    'yellow': () => img.src = './img/amarelo.png',
    'green': () => img.src = './img/verde.png',
    'automatic': () => intervalId = setInterval(changecolor, 1000)
}

buttons.addEventListener('click', trafficLight)

/*

*/