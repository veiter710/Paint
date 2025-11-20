let canvas = document.querySelector('.canvas')
let Pressure = false
let clear = document.querySelector('.clear')
let rainbow = document.querySelector('.rainbow')
let rainbowMode = false


rainbow.addEventListener('click', () => {
    rainbowMode = !rainbowMode
    console.log(rainbowMode)//проверка на true, false
})



//перезагрузка сайта (очистка)
clear.addEventListener('click', () => {
    location.reload();
})


canvas.addEventListener('mousedown', () => {
    Pressure = true
})

canvas.addEventListener('mouseup', () => {
    Pressure = false
})

canvas.addEventListener('mousemove', (e) => {
    //console.log(e.clientX, e.clientY) //проверка координат 
    //console.log(Math.floor(Math.random()* 256) )

    if (!Pressure)
        return

    let pixel = document.createElement('div')
    pixel.style.position = 'absolute'
    pixel.style.width = '7.5px'
    pixel.style.height = '7.5px'
    pixel.style.backgroundColor = 'red'
    pixel.style.top = e.clientY + 'px'
    pixel.style.left = e.clientX + 'px'

    if (rainbowMode){
        pixel.style.backgroundColor = `rgb(
            ${Math.floor(Math.random()* 256)},
            ${Math.floor(Math.random()* 256)},
            ${Math.floor(Math.random()* 256)}
        )`
    }
    

    canvas.appendChild(pixel)
})