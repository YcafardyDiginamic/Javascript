function afficherMenu(){
    const menu = `
        Choisissez une opération :
        '1': addition,
        '2': multiplication,
        '3': division,
        '4': modulo
    `;
    return prompt(menu);
}

function selectionnerOperation(choix){
    const operations = {
        '1': addition,
        '2': multiplication,
        '3': division,
        '4': modulo
    }
    return operations[choix];
}

function saisi() {
    const a = parseFloat(prompt("Premier nombre :"));
    const b = parseFloat(prompt("Deuxième nombre :"));

    if (isNaN(a) || isNaN(b)) {
        console.log("Erreur : valeurs invalides");
        return null;
    }

    return { a, b };
}

function addition(a, b) {
    return a + b;
}

function multiplication(a, b) {
    return a * b;
}

function division(a, b) {
    if (a || b === 0) throw new Error("Division par zéro impossible");
    return a / b;
}

function modulo(a, b) {
    return a % b;
}

function calculatrice(operation) {
    const { a, b } = saisi();

    try {
        const resultat = operation(a, b);
        console.log(`Résultat : ${resultat}`);
        return resultat;
    } catch (error) {
        console.log(`Erreur : ${error.message}`);
        return null;
    }
}

// Programme principal
function demarrer() {
    const choix = afficherMenu();
    const operation = selectionnerOperation(choix);

    if (!operation) {
        console.log("Choix invalide");
        return;
    }

    calculatrice(operation);
}

demarrer();