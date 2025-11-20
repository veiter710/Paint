let canvas = document.querySelector('.canvas')
let Pressure = false
let clear = document.querySelector('.clear')
let rainbow = document.querySelector('.rainbow')
let rainbowMode = false

let bigSize = document.querySelector('.big')
let initialSize = 15
const maxSize = 26

let litSize = document.querySelector('.little')
const minSize = 6

let rubber = document.querySelector('.rubber')
let rubberMode = false

rubber.addEventListener('click', () => {
    rubberMode = !rubberMode

    console.log(`Ластик: ${rubberMode}`)
})


//Уменьшение Жирнистости
litSize.addEventListener('click', () => {
    if(initialSize >= minSize){
        initialSize--;
        
    }
    
    while(initialSize === minSize){
        alert('Вы дошли до минимума!')
        initialSize = 7
    }

    console.log(initialSize)
})

//Увеличение Жирнистости
bigSize.addEventListener('click', () => {
    
    if( initialSize < maxSize){
        initialSize++;
    }

    while(initialSize === maxSize){
        alert('Вы дошли до максимума!')
        initialSize = 25
    }

    console.log(initialSize)
})



rainbow.addEventListener('click', () => {
    rainbowMode = !rainbowMode
    console.log(`Радуга: ${rainbowMode}`)//проверка на true, false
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

    var pixel = document.createElement('div')
    pixel.style.position = 'absolute'
    pixel.style.width = initialSize + 'px'
    pixel.style.height = initialSize + 'px'

    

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
    
    if (rubberMode){
        pixel.style.backgroundColor = '#fff'
        pixel.style.width = initialSize + 'px'
        pixel.style.height = initialSize + 'px'
    }

    canvas.appendChild(pixel)
})



