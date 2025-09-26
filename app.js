const prompt = require("prompt-sync")(); 

function addition(a, b) { return a + b; }
function soustraction(a, b) { return a - b; }
function multiplication(a, b) { return a * b; }
function division(a, b) {
  if (b === 0) return "Erreur : Division par zéro impossible.";
  
  return a / b; 
}



while (true) {
  console.log("\n=== CALCULATRICE SIMPLE ===");
  console.log("1. Addition");
  console.log("2. Soustraction");
  console.log("3. Multiplication");
  console.log("4. Division");
  console.log("5. Quitter");

  let choix = prompt("Choisissez une opération : ");

  if (choix === "5") {
    console.log(" Au revoir !");
    break;

  }

  let a = Number(prompt("Entrez le premier nombre : "));
  let b = Number(prompt("Entrez le deuxième nombre : "));
  let resultat;

  if (choix === "1") {
    resultat = addition(a, b);
    console.log(`Résultat : ${resultat}`);
  } else if (choix === "2") {
    resultat = soustraction(a, b);
    console.log(`Résultat : ${resultat}`);
  } else if (choix === "3") {
    resultat = multiplication(a, b);
    console.log(`Résultat : ${resultat}`);
  } else if (choix === "4") {
    resultat = division(a, b);
    console.log(`Résultat : ${resultat}`);
  } else {
    console.log(" Choix invalide !");
  }
}