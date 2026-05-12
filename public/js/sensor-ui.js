function startSensor() {
    setInterval(() => {

        // valeur aléatoire entre 60 et 100
        const value = Math.floor(Math.random() * 40) + 60;

        // afficher
        document.getElementById("sensorValue").innerText =
            value + " bpm";

        // envoyer vers FHIR
        afficherFHIR(value);

    }, 2000); // toutes les 2 secondes
}

startSensor();
