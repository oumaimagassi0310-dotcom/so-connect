function afficherFHIR(value) {
    const fhir = {
        resourceType: "Observation",
        code: {
            coding: [{
                system: "http://loinc.org",
                code: "8867-4",
                display: "Heart rate"
            }]
        },
        valueQuantity: {
            value: value,
            unit: "bpm"
        }
    };

    document.getElementById("fhirData").innerText =
        JSON.stringify(fhir, null, 2);
}
