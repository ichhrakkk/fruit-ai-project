console.log("SCRIPT JS LOADED");

// ================= ANIMATIONS =================
window.addEventListener("load", () => {
    const accueil = document.querySelector(".accueil-content");
    if (accueil) {
        accueil.style.opacity = "1";
        accueil.style.transform = "translateY(0)";
    }

    const elements = document.querySelectorAll(
        ".hero-title, .hero-subtitle, .hero-text, .hero-buttons"
    );

    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.transition = "all 0.6s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
        }, index * 200);
    });
});

// ================= SLIDER (SÉCURISÉ) =================
const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
    let index = 0;

    function changeSlide() {
        slides[index].classList.remove("active");
        index = (index + 1) % slides.length;
        slides[index].classList.add("active");
    }

    slides[0].classList.add("active");
    setInterval(changeSlide, 3000);
}

// ================= UPLOAD & IA =================


const checkBtn = document.getElementById("checkBtn");
const fileInput = document.getElementById("fileInput");

const resultContainer = document.getElementById("resultContainer");
const previewImage = document.getElementById("previewImage");
const resultText = document.getElementById("resultText");

if (checkBtn && fileInput && resultContainer && previewImage && resultText) {
    checkBtn.addEventListener("click", async () => {
        const file = fileInput.files[0];

        if (!file) {
            alert("Veuillez sélectionner une image");
            return;
        }

        // 🔹 Afficher la fenêtre
        resultContainer.style.display = "block";
        resultText.textContent = "Analyse en cours...";
        resultText.style.color = "black";

        // 🔹 Afficher l’image uploadée
        const reader = new FileReader();
        reader.onload = () => {
            previewImage.src = reader.result;
        };
        reader.readAsDataURL(file);

        // 🔹 Envoyer au backend
        const formData = new FormData();
        formData.append("image", file);

        try {
            const response = await fetch(
                "https://lannie-heterochromatic-semiopenly.ngrok-free.dev/predict",
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!response.ok) {
                throw new Error("Erreur serveur");
            }

            const data = await response.json();
            console.log("Server response:", data);

            // 🔹 Affichage résultat IA
            if (data.result.includes("Healthy")) {
                resultText.textContent = "✅ Produit sain (Healthy)";
                resultText.style.color = "green";
            } else {
                resultText.textContent = "❌ Produit pourri (Rotten)";
                resultText.style.color = "red";
            }

        } catch (error) {
            console.error(error);
            resultText.textContent = "Erreur de connexion au serveur";
            resultText.style.color = "red";
        }
    });
}
