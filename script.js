console.log("Portfolio Loaded 🔥");
const sections = document.querySelectorAll("section");

window.addEventListener("scroll", () => {
    sections.forEach(sec => {
        const top = sec.getBoundingClientRect().top;
        if (top < window.innerHeight - 100) {
            sec.classList.add("show");
        }
    });
});
document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Project will be added soon 🔥");
    });
});
window.onload = function () {
    alert("Welcome to my portfolio (vitch) 🔥");
};