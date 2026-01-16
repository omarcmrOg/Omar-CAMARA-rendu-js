document.addEventListener("DOMContentLoaded", () => {
    const slides = [
        { nom: "Riko", image: "../Images/Anime_Riko_Square.png" },
        { nom: "Zoro", image: "../Images/Zoro_perdu.webp" },
        { nom: "Legu", image: "../Images/Anime_Reg_Square.webp" }
    ];

    let indexActuel = 0;

    const imageAffichée = document.getElementById("carousel-img");
    const nomAffiché = document.getElementById("carousel-name");
    const boutonPrecedent = document.getElementById("prevBtn");
    const boutonSuivant = document.getElementById("nextBtn");

    function actualiserCarousel() {
        
        imageAffichée.src = slides[indexActuel].image;
       
        nomAffiché.innerText = slides[indexActuel].nom;
        
        console.log("Slide actuel : " + indexActuel + " - " + slides[indexActuel].nom);
    }

    if (boutonSuivant && boutonPrecedent) {
        boutonSuivant.onclick = function() {
            indexActuel++;
            if (indexActuel >= slides.length) {
                indexActuel = 0; 
            }
            actualiserCarousel();
        };

        boutonPrecedent.onclick = function() {
            indexActuel--;
            if (indexActuel < 0) {
                indexActuel = slides.length - 1;
            }
            actualiserCarousel();
        };
    }
});