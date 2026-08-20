function activeNav(element) {
    document.querySelectorAll(".nav a").forEach(function(nav) {
        nav.classList.remove("active");
    });

    element.classList.add("active");
}