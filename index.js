const buttons = document.getElementsByClassName("press-button")

const clicks = function() {
    console.log(buttons);
    document.getElementsByClassName("press-button")[1].textContent = 'lol'
    document.body.classList.toggle("dark-theme")
}

let c = 0

function count() {
    document.getElementById("counnter").value = c;
    c = c + 1;
}
