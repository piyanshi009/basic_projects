function toggleVisibility(id) {
    let element = document.querySelector(`.${id}`);
    element.style.display = element.style.display === "none" ? "block" : "none";
}


document.querySelector(".Desktop-searchbar").addEventListener("input", function() {
    console.log("Searching for:", this.value);
});


document.querySelectorAll("nav ul li").forEach(item => {
    item.addEventListener("mouseover", () => item.style.color = "red");
    item.addEventListener("mouseout", () => item.style.color = "black");
});