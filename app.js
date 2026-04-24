const input = document.getElementById("messageInput");
const output = document.getElementById("outputBox");
const button = document.getElementById("postBtn");

function postAnnouncement() {
    let message = input.value.trim();

    // Check if empty
    if (message === "") {
        alert("Please type a message!");
        return;
    }

    // Display message
    output.innerText = message;

    // Clear input
    input.value = "";
}

// Button click
button.addEventListener("click", postAnnouncement);

// Press Enter
input.addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        postAnnouncement();
    }
});