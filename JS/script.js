console.log("hhhhhhnndcsqnj");

async function fetchPlants() {
    let response = await fetch("./plants.json");
    
    let plantsAPI = await response.json(); 
    console.log(plantsAPI.plants);
    return plantsAPI.plants;
};

function savePlante(listPlants){
    return localStorage.setItem("plantes", JSON.stringify(listPlants));

};
function getPlantes(){
    return JSON.parse(localStorage.getItem("plantes")) || [];
}
function afficherPlants() {
    let cartPlants = getPlantes();

    let conteneurPlantes = document.querySelector("#conteneurPlantes");

    conteneurPlantes.innerHTML = "";

    cartPlants.forEach(plante => {

        // console.log(plante);

        let carte = document.createElement("div");

        carte.setAttribute("data-cart", plante.id);

        carte.innerHTML = `
            <h3>${plante.name}</h3>

            <img src="${plante.image}" alt="${plante.name}" height="100" width="100">

            <p>${plante.scientificName}</p>
            <p>Catégorie : ${plante.category}</p>
            <p>Exposition : ${plante.exposition}</p>
            <p>Arrosage : ${plante.watering}</p>
            <p>Prix : ${plante.price} DH</p>
            <p>Quantité : ${plante.quantity}</p>
            <div id="btnsCart">
                <button id="boutonSupprimer" value="suprimer">Supprimer</button>
                <button id="boutonModifier" value="modifier">Modifier</button>
            <div>

        `;

        conteneurPlantes.append(carte);
    });
};

function btnAction(){
    let listPlants = getPlantes()

    let conteneurPlantes = document.querySelector("#conteneurPlantes");
    conteneurPlantes.addEventListener("click", (event) => {
        let carte = event.target.closest("[data-cart]");
        if (!carte) return;
        let listPlants = getPlantes();   // <-- hna
        let indexCart = carte.dataset.cart;
        let valueBtnCart = event.target.value;
        if (valueBtnCart == "suprimer") suprimerCartInfo(indexCart, valueBtnCart, listPlants);
        if (valueBtnCart == "modifier") modifierCartInfo(indexCart, valueBtnCart, listPlants);
    });


};
//
function suprimerCartInfo(index, value, listPlants) {

    let removeIndex = listPlants.findIndex(plante => plante.id == index);

    if (removeIndex === -1) return;

    let removeCarte = listPlants[removeIndex];

    let partCartPlanteRemove = document.querySelector(`[data-cart="${removeCarte.id}"]`);

    partCartPlanteRemove.remove();

    listPlants.splice(removeIndex, 1);

    savePlante(listPlants);

    console.log(listPlants);
    console.log("Après suppression:", getPlantes().length);
}
function modifierCartInfo(index ,value,listPlants){
    let cartPlanteClick = listPlants.find(plante => plante.id == index);
    console.log(cartPlanteClick);
    console.log(listPlants);
    console.log(index,value);
};
// .plants[0]
// ajouter plante
function ajouterPlante() {
    
    

    let dialgue = document.querySelector("#dialgueAjouterPlante");

    let boutonAjouter = document.querySelector('[href="#dialgueAjouterPlante"]');

    let boutonFermer = document.querySelector("#fermerDialog");
    let formaile = document.querySelector("#formulairePlante");


    console.log(dialgue);
    console.log(boutonAjouter);

    
    formaile.addEventListener("submit", (event) => {
        event.preventDefault();
        let listPlants = getPlantes();
        let plante = {
            id: "plt-" + Date.now(),
            name : document.querySelector("#nom").value,
            scientificName : document.querySelector("#nomScientifique").value,
            category : document.querySelector("#categorie").value,
            exposition : document.querySelector("#exposition").value,
            watering : document.querySelector("#arrosage").value,
            quantity : document.querySelector("#quantite").value,
            price : document.querySelector("#prix").value,
            image : document.querySelector("#image").value

            
            
            
        };
        listPlants.push(plante);
        savePlante(listPlants);
        formaile.reset();
        dialgue.close();
        afficherPlants();
        
    });


    
    boutonAjouter.addEventListener("click", (event) => {
        dialgue.showModal();

    });

    boutonFermer.addEventListener("click", function() {

        dialgue.close();

    });

};



async function init(){
    if (getPlantes().length === 0) {
        let listPlants = await fetchPlants();
        savePlante(listPlants);
    }
    afficherPlants();
    btnAction();
    ajouterPlante();
};
init();
