const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
        formStatus.textContent = "Please complete all fields.";
        return;
    }

    const submitButton = contactForm.querySelector("button[type='submit']");

    submitButton.disabled = true;
    submitButton.textContent = "Sending...";

    try {
        const response = await fetch("/contact", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email,
                message: message
            })
        });

        const result = await response.json();

        if (!response.ok) {
            throw new Error(result.message || "Failed to send message.");
        }

        formStatus.textContent = "Your message has been sent successfully!";
        formStatus.style.color = "#314b6e";

        contactForm.reset();

    } catch (error) {
        formStatus.textContent = error.message || "Something went wrong.";
        formStatus.style.color = "#b54747";

    } finally {
        submitButton.disabled = false;
        submitButton.textContent = "Send Message";
    }
});