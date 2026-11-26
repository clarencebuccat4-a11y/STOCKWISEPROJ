if (sessionStorage.getItem("loggedIn") !== "true") {
    location.replace("login.html");
}

function logout() {
    sessionStorage.removeItem("loggedIn");
    location.replace("login.html");
}