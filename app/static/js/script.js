
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

if (contactForm) {
    contactForm.addEventListener("submit", async function (event) {
        event.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        if (!name || !email || !message) {
            formStatus.textContent = "Mohon lengkapi semua kolom terlebih dahulu.";
            formStatus.style.color = "#b54747";
            return;
        }

        const submitButton = contactForm.querySelector("button[type='submit']");

        submitButton.disabled = true;
        submitButton.textContent = "Mengirim...";

        formStatus.textContent = "";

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
                throw new Error(
                    result.message || "Pesan gagal dikirim."
                );
            }

            formStatus.textContent = "Pesan berhasil dikirim. Terima kasih!";
            formStatus.style.color = "#314b6e";

            contactForm.reset();

        } catch (error) {
            formStatus.textContent =
                error.message || "Terjadi kesalahan saat mengirim pesan.";

            formStatus.style.color = "#b54747";

        } finally {
            submitButton.disabled = false;
            submitButton.textContent = "Kirim Pesan";
        }
    });
}
