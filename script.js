$(document).ready(function () {
    // Persist theme preference across Resume and Bio-Data pages
    if (localStorage.getItem("theme") === "dark") {
        $("body").addClass("dark-mode");
        $("#theme-toggle").text("Light Mode");
    }

    $("#theme-toggle").on("click", function () {
        $("body").toggleClass("dark-mode");
        const isDark = $("body").hasClass("dark-mode");
        localStorage.setItem("theme", isDark ? "dark" : "light");
        $(this).text(isDark ? "Light Mode" : "Dark Mode");
    });

    // Smooth section toggle using jQuery
    $(".toggle-btn").on("click", function () {
        const target = $(this).data("target");
        $(target).slideToggle(200);
        $(this).text($(this).text() === "Hide" ? "Show" : "Hide");
    });
});
