function toggleSidebar() {
    document.getElementById("sidebar").style.width = "300px";
    document.getElementById("overlay").classList.add("active");
}

function closeSidebar() {
    document.getElementById("sidebar").style.width = "0";
    document.getElementById("overlay").classList.remove("active");
}
