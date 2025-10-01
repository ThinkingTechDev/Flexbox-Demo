const container = document.getElementById("flex-container");

document.getElementById("direction").addEventListener("change", (e) => {
    container.style.flexDirection = e.target.value;
});

document.getElementById("justify").addEventListener("change", (e) => {
    container.style.justifyContent = e.target.value;
});

document.getElementById("align").addEventListener("change", (e) => {
    container.style.alignItems = e.target.value;
});

document.getElementById("gap").addEventListener("change", (e) => {
    container.style.gap = e.target.value;
});
