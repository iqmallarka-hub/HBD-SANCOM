
function openWebsite() {

    document.getElementById("opening").style.display = "none";

    document.getElementById("main-content").classList.remove("hidden");

    showPage("dashboard");

}


function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(function(page) {
        page.classList.remove("active");
    });

    const selectedPage = document.getElementById(pageId);

    if (selectedPage) {
        selectedPage.classList.add("active");
    }

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}
