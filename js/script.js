// Welcome Text with JavaScript prompt
document.addEventListener("DOMContentLoaded", () => {
    let userName = prompt("Kenalan dulu yuk, siapa nama kamu ?");
    if (userName) {
        document.getElementById("welcomeText").textContent = `Hai ${userName}, Selamat Datang di Beranda Website Kami`;
    }
});

// Form Validation
document.getElementById("contactForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !phone || !message) {
        alert("Mohon dilengkapi ya informasinya :)");
        return;
    }

    // Display submitted values
    document.getElementById("output").innerHTML = `
        <h4>Submitted Data:</h4>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Phone:</strong> ${phone}</p>
        <p><strong>Message:</strong> ${message}</p>
    `;

    this.reset();
});
