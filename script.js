let data = [];

fetch("data.json")
    .then(response => response.json())
    .then(jsonData => {
        data = jsonData;
    });

function analyzeSymptoms() {

    const input = document.getElementById("symptom").value.toLowerCase().trim();
    const resultDiv = document.getElementById("result");

    let matches = [];

    data.forEach(condition => {
        condition.symptoms.forEach(symptom => {
            if (symptom.toLowerCase().includes(input)) {
                matches.push(condition);
            }
        });
    });

    resultDiv.innerHTML = "";

    if (matches.length > 0) {
        matches.forEach(match => {
            resultDiv.innerHTML += `
                <div class="card">
                    <h3>${match.condition}</h3>
                    <p><strong>Remedies:</strong> ${match.remedies.join(", ")}</p>
                </div>
            `;
        });
    } else {
        resultDiv.innerHTML = "<p>No remedies found. Try another symptom.</p>";
    }
}