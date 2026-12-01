console.log("hhhhhhnndcsqnj");

async function fetchPlants() {
    let response = await fetch("./plants.json");

    let plantsAPI = await response.json(); 
    return plantsAPI;
}
function afficherPlants(cartPlants) {

    let conteneurPlantes = document.querySelector("#conteneurPlantes");

    conteneurPlantes.innerHTML = "";

    cartPlants.plants.forEach(plante => {

        console.log(plante);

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

function btnAction(listPlants){
    let conteneurPlantes = document.querySelector("#conteneurPlantes");
    conteneurPlantes.addEventListener("click", (event) => {
        let indexCart = event.target.closest("[data-cart]").dataset.cart;
        let valueBtnCart = event.target.value;
        console.log(indexCart,valueBtnCart);
        if(valueBtnCart =="suprimer"){
            suprimerCartInfo(indexCart,valueBtnCart,listPlants);
            

        };
        if (valueBtnCart == "modifier"){
            modifierCartInfo(indexCart,valueBtnCart,listPlants);


        };

    });


};
//
function suprimerCartInfo(index ,value,listPlants){
    let cartPlanteClick = listPlants.plants.find(plante => plante.id == index);
    let partCartPlanteRemove = document.querySelector(`[data-cart = ${cartPlanteClick.id}]`);
    partCartPlanteRemove.remove();
    console.log(partCartPlanteRemove);
    console.log(listPlants);


    console.log(index,value);
    
};
function modifierCartInfo(index ,value,listPlants){
    let cartPlanteClick = listPlants.plants.find(plante => plante.id == index);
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
        dialgue.close();
        let plante = {
            id: "plt-" + Date.now(),
            nom : document.querySelector("#nom").value,
            nomScientifique : document.querySelector("#nomScientifique").value,
            categorie : document.querySelector("#categorie").value,
            exposition : document.querySelector("#exposition").value,
            arrosage : document.querySelector("#arrosage").value,
            quantite : document.querySelector("#quantite").value,
            prix : document.querySelector("#prix").value,
            image : document.querySelector("#image").value



        };
        console.log(plante);
        
    });


    
    boutonAjouter.addEventListener("click", (event) => {
        dialgue.showModal();

    });

    boutonFermer.addEventListener("click", function() {

        dialgue.close();

    });

}



async function init(){
    let listPlants = await fetchPlants();
    afficherPlants(listPlants);
    btnAction(listPlants);
    console.log(listPlants);
    ajouterPlante();
};
init();