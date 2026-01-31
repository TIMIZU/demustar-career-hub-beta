function login() {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();

    const start = 6225111350001;
    const end   = 6225111350270;

    if (!username || !password) {
        alert("Username dan password wajib diisi");
        return;
    }

    if (username !== password) {
        alert("Password harus sama dengan username");
        return;
    }

    const userNumber = Number(username);

    if (isNaN(userNumber) || userNumber < start || userNumber > end) {
        alert("Username tidak terdaftar");
        return;
    }

    // SIMPAN SESSION
localStorage.setItem("pip_logged_in", "true");
localStorage.setItem("pip_user", username);
localStorage.setItem("login_success", "true");
window.location.href = "index.html";

}


