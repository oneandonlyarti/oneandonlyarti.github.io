const buttons = document.getElementsByClassName("press-button")
const slider = document.getElementById("sldr")

let picture = document.getElementsByClassName("picture-slot")
let pictureopacity = picture.opacity
let slidervalue = slider.value
let c = 0

slider.value = 0
pictureopacity = slidervalue

const clicks = function() {
    console.log(buttons);
    document.body.classList.toggle("dark-theme")
}

function count() {
    document.getElementById("counnter").value = c;
    c = c + 1;
}
