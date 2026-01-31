document.addEventListener("DOMContentLoaded", () => {
    const user = localStorage.getItem("pip_user");
    const userNameEl = document.getElementById("userName");

    if (user && userNameEl) {
        userNameEl.textContent = `👤 ${user}`;
    }
});

// auth.js
if (!localStorage.getItem("pip_logged_in")) {
    window.location.replace("login.html");
}
