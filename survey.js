let surveyForm = document.getElementById("donorSurvey");
let output = document.getElementById("output");

function displayResponses() {

    let responses = JSON.parse(
        localStorage.getItem("donorFeedback")
    ) || [];

    if (responses.length === 0) {
        output.textContent = "No feedback submitted yet.";
    }
    else {
        output.textContent = JSON.stringify(responses, null, 4);
    }
}

// Display previously stored responses
displayResponses();

// Handle survey submission
surveyForm.addEventListener("submit", function(event) {

    event.preventDefault();

    let response = {
        donorName: document.getElementById("donorName").value.trim(),
        bloodGroup: document.getElementById("surveyBloodGroup").value,
        experience: document.getElementById("experience").value,
        recommend: document.getElementById("recommend").value,
        feedback: document.getElementById("feedback").value.trim()
    };

    let responses = JSON.parse(
        localStorage.getItem("donorFeedback")
    ) || [];

    responses.push(response);

    localStorage.setItem(
        "donorFeedback",
        JSON.stringify(responses)
    );

    displayResponses();

    alert("Feedback submitted successfully!");

    surveyForm.reset();

});

// Clear stored feedback
document.getElementById("clearButton")
.addEventListener("click", function() {

    if (confirm("Are you sure you want to clear all feedback?")) {

        localStorage.removeItem("donorFeedback");

        displayResponses();

        alert("Stored feedback cleared!");

    }

});