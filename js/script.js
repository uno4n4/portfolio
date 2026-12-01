const p = document.querySelectorAll(".eyes");
const eyes = document.querySelectorAll(".icon");

// Itérer sur chaque élément de `p` et `eyes`
p.forEach((el, index) => {
  el.addEventListener("mouseover", () => {
    eyes[index].style.display = "inline";  // Afficher l'icône
    eyes[index].style.opacity = "1";      // Optionnel : Rendre l'icône visible ()
  });

  el.addEventListener("mouseout", () => {
    eyes[index].style.display = "none";   // Cacher l'icône
    eyes[index].style.opacity = "0";      // Optionnel : Rendre l'icône invisible
  });
});
