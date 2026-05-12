function login() {
    const username = document.getElementById("username").value;
    const role = document.getElementById("role").value;

    if (!username) {
        alert("Entre un nom !");
        return;
    }

    // sauvegarder
    localStorage.setItem("username", username);
    localStorage.setItem("role", role);

    // redirection
    if (role === "patient") {
        window.location.href = "/pages/patient.html";
    } else {
        window.location.href = "/pages/medecin.html";
    }
}
