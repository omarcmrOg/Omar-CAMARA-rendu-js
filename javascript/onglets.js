// pour changer d'onglet
function ouvrirOnglet(evt, nomPerso) {
    var i, tabcontent, tablinks;

    // Cacher tout le contenu
    tabcontent = document.getElementsByClassName("tabcontent");
    for (i = 0; i < tabcontent.length; i++) {
        tabcontent[i].style.display = "none";
    }

    // Désactiver tous les boutons
    tablinks = document.getElementsByClassName("tablinks");
    for (i = 0; i < tablinks.length; i++) {
        tablinks[i].className = tablinks[i].className.replace(" active", "");
    }

    // Afficher le bon contenu
    document.getElementById(nomPerso).style.display = "block";
    evt.currentTarget.className += " active";
}


// -------------------FILTRAGE DES EPISODES ---------------------
function filtrerEpisodes() {
    var choix = document.getElementById("filterEpisodes").value;
    var episodes = document.getElementsByClassName("episode");

    for (var i = 0; i < episodes.length; i++) {
        if (choix === "tout") {
            episodes[i].style.display = "block";
        }
        else {
            if (episodes[i].classList.contains(choix)) {
                episodes[i].style.display = "block";
            } else {
                episodes[i].style.display = "none";
            }
        }
    }
}