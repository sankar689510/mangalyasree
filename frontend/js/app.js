const API = "http://localhost:5000"

function token() {
    return localStorage.getItem("token")
}

function logout() {
    localStorage.clear()
    window.location = "index.html"
}

function protect() {
    if (!token()) {
        window.location = "login.html"
    }
}

function showNav() {

    const guest = document.getElementById("guestNav")
    const user = document.getElementById("userNav")

    if (!guest || !user) return

    if (token()) {
        guest.style.display = "none"
        user.style.display = "flex"
    } else {
        guest.style.display = "flex"
        user.style.display = "none"
    }

}