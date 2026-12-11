let svg = document.getElementById("svg")
let nav = document.getElementsByTagName("nav")
let navA = document.querySelectorAll("nav a")

for (const a of navA) {
    a.addEventListener("click", function (event) {
        nav[0].classList.remove("active")
    })
}

svg.addEventListener("click", function (event) {
    nav[0].classList.toggle("active")
})




