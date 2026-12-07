console.log("hhhhhhnndcsqnj");
function inputRecharcherVilleMeteo() {
    let formulaireMeteoVille = document.querySelector("#formulaireMeteo");

    formulaireMeteoVille.addEventListener("submit", async (event) => {
        event.preventDefault();

        let inputVille = document.querySelector("#inputVille");
        let ville = inputVille.value.trim();

        if (!ville) return;

        let coordonnees = await fetchCoordonneesVille(ville);

        if (coordonnees === null) return;

        
        
        
        
    });
    // console.log(ville);
    // return ville;
};

async function fetchCoordonneesVille(ville) {
    console.log(ville);
    try{
        let response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${ville}`);
        if (!response.ok) {
            throw new Error("Erreur de chargement");
        }
        let infoVille = await response.json();
    
    
        if (!infoVille.results || infoVille.results.length === 0) {
            console.log("ville ne trouve pas");
            return;
        }
        coordonneesMeteoVille(infoVille,ville);

    }catch(error){
        console.error("error:",error.message);

    } finally{
        console.log("fin de traitement")
    }



    
};
function coordonneesMeteoVille(infoVille,ville){
    
    let afficherNomVille = document.querySelector("#villeMeteo").querySelector("strong");


    let afficherPays = document.querySelector("#villeMeteo").querySelector("span");
    afficherNomVille.textContent = ville;

    afficherPays.textContent = infoVille.results[0].country;

    let indexLatitude = infoVille.results[0].latitude;
    let indexLongitude = infoVille.results[0].longitude;

    let coordonneesVille = {
        latitude: indexLatitude,
        longitude: indexLongitude
    };

    console.log(coordonneesVille);

    fetchInfoMeteoVilleParCoordonnees(coordonneesVille);

}









async function fetchInfoMeteoVilleParCoordonnees(indexVille){
    
    try{
        let response = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${indexVille.latitude}&longitude=${indexVille.longitude}&current=temperature_2m,wind_speed_10m&hourly=temperature_2m,relative_humidity_2m,wind_speed_10m,precipitation`);
        if(!response.ok){
            throw new Error("Erreur de chargement");
        };
        let meteoInfoVille = await response.json();
        meteoOption(meteoInfoVille);

    }catch(error){
        console.error("error:",error.message);

    }finally{
        console.log("fin de traitement");
    }

    
};
function meteoOption(meteoInfoVille){
    let listMeteoOption = [];
    let Temperature = {
        name : "temperatur",
        valeur :meteoInfoVille.current.temperature_2m,
        units :meteoInfoVille.hourly_units.temperature_2m,

    }
    listMeteoOption.push(Temperature);
    let Vent = {
        name : "vent",
        valeur :meteoInfoVille.current.wind_speed_10m,
        units :meteoInfoVille.hourly_units.wind_speed_10m,

    }
    listMeteoOption.push(Vent);
    let Precipitations = {
        name : "Précipitations",
        valeur :meteoInfoVille.hourly.precipitation[0],
        units :meteoInfoVille.hourly_units.precipitation,

    }
    listMeteoOption.push(Precipitations);
    let Humidite = {
        name : "Humidité",
        valeur :meteoInfoVille.hourly.relative_humidity_2m[0],
        units :meteoInfoVille.hourly_units.relative_humidity_2m,

    }
    listMeteoOption.push(Humidite);
    


    // console.log(listMeteoOption,meteoInfoVille);
    afficherMeteoOption(listMeteoOption);
    


}
function afficherMeteoOption(listMeteoOption) {
    let getStatistiqueMeteoVille = document.querySelector(".statistiqueMeteoVille");

    let statistiqueMeteoVilleDiv = document.querySelector("#temperatureMeteo");

    let listDiv = [statistiqueMeteoVilleDiv,...getStatistiqueMeteoVille.querySelectorAll("div")];

    console.log(listDiv);
    let index = 0;

    listDiv.forEach(meteoDivOption => {
        meteoDivOption.querySelector("span").textContent = listMeteoOption[index].name;
        meteoDivOption.querySelector("strong").textContent = `${listMeteoOption[index].valeur} ${listMeteoOption[index].units}`;
        index++;
    });
}


//=======================================================

async function fetchPlants() {
    try{
        let response = await fetch("./plants.json");
        if (!response.ok){
            throw new Error("Erreur de chargement");
        };
        let plantsAPI = await response.json(); 
        console.log(plantsAPI.plants);
        return plantsAPI.plants;


    }catch(error){
        console.error("error:",error.message);


    }finally{
        console.log("fin de traitement");
    }
};

function savePlante(listPlants){
    return localStorage.setItem("plantes", JSON.stringify(listPlants));

};
function getPlantes(){
    return JSON.parse(localStorage.getItem("plantes")) || [];
}
// afficher les plantes
function afficherPlants(categorySelected = "Tous",planteTri = getPlantes()) {
    let cartPlants = planteTri;
    statistiquePlanles();
    console.log(categorySelected);


    let conteneurPlantes = document.querySelector("#conteneurPlantes");

    conteneurPlantes.innerHTML = "";

    cartPlants.forEach(plante => {
        if (categorySelected === "Tous" || categorySelected === plante.category){

            let carte = document.createElement("div");
    
            carte.setAttribute("data-cart", plante.id);
    
            carte.innerHTML = `
                <h3>${plante.name}</h3>
    
                <img src="${plante.image}" alt="${plante.name}">
    
                <p>${plante.scientificName}</p>
                <p>Catégorie : ${plante.category}</p>
                <p>Exposition : ${plante.exposition}</p>
                <p>Arrosage : ${plante.watering}</p>
                <p>Prix : ${plante.price} DH</p>
                <p style="background-color: ${plante.quantity <= 5 ? 'gold' : 'transparent'}">Quantité : ${plante.quantity}</p>
                <div class="btnsCart">
                    <button id="boutonSupprimer" value="suprimer">Supprimer</button>
                    <button id="boutonModifier" value="modifier">Modifier</button>
                <div>
    
            `;
    
            conteneurPlantes.append(carte);
        };


    });
};
// btn de modifier et suprimer
function btnAction(){
    let listPlants = getPlantes()

    let conteneurPlantes = document.querySelector("#conteneurPlantes");
    conteneurPlantes.addEventListener("click", (event) => {
        let carte = event.target.closest("[data-cart]");
        if (!carte) return;
        let listPlants = getPlantes();   // <-- hna
        let indexCart = carte.dataset.cart;
        let valueBtnCart = event.target.value;
        if (valueBtnCart == "suprimer") {
            let suprimerValid = window.prompt("Enter 'suprimerCart' pour la validation");

            if (suprimerValid === "suprimerCart") {
                suprimerCartInfo(indexCart, listPlants);
            } else {
                return;
            }
        }
        

        
        if (valueBtnCart == "modifier") modifierCartInfo(indexCart, listPlants);
    });


};
//
function suprimerCartInfo(index, listPlants) {
    let indexCartSuprimerClick = listPlants.findIndex(plante => plante.id == index);
    if (indexCartSuprimerClick === -1) return ;
    // console.log(cartSuprimerClick,indexCartSuprimerClick);
    listPlants.splice(indexCartSuprimerClick,1);
    savePlante(listPlants);
    Swal.fire({
        title: "Bravo !",
        text: "Votre plante a été suprimer avec succès",
        icon: "success",
        confirmButtonText: "OK"
    });
    statistiquePlanles()
    afficherPlants();
    
};
let idPlanteModifier = null;
function modifierCartInfo(indexId ,listPlants){
    let dialgue = document.querySelector("#dialgueAjouterPlante");
    let cartModiferClick = listPlants.find(plante => plante.id == indexId);
    console.log(cartModiferClick);
    if (!cartModiferClick) return;
    document.querySelector("#nom").value = cartModiferClick.name;
    document.querySelector("#nomScientifique").value = cartModiferClick.scientificName;
    document.querySelector("#categorie").value = cartModiferClick.category;
    document.querySelector("#exposition").value = cartModiferClick.exposition;
    document.querySelector("#arrosage").value = cartModiferClick.watering;
    document.querySelector("#quantite").value = cartModiferClick.quantity;
    document.querySelector("#prix").value = cartModiferClick.price;
    document.querySelector("#image").value = cartModiferClick.image;
    idPlanteModifier = indexId;
    dialgue.showModal();
    document.querySelector("#formulairePlante").querySelector("[type='submit']").textContent = "save";
    
  
    




};

// .plants[0]
// ajouter plante
// ajouter plante

function ajouterPlante() {

    let dialgue = document.querySelector("#dialgueAjouterPlante");
    let boutonAjouter = document.querySelector('[href="#dialgueAjouterPlante"]');
    let boutonFermer = document.querySelector("#fermerDialog");
    let formaile = document.querySelector("#formulairePlante");

    boutonAjouter.addEventListener("click", (event) => {

        event.preventDefault();
        
        idPlanteModifier = null;

        formaile.reset();

        dialgue.showModal();

    });

    boutonFermer.addEventListener("click", () => {
        dialgue.close();
    });

    formaile.addEventListener("submit", (event) => {

        event.preventDefault();
        if (!validationFormulaire()) {
            return;
        }
        
        let listPlants = getPlantes();



        if (idPlanteModifier === null) {
            let plante = {
                
                id: "plt-" + Date.now(),
                
                name: document.querySelector("#nom").value,
                scientificName: document.querySelector("#nomScientifique").value,
                category: document.querySelector("#categorie").value,
                exposition: document.querySelector("#exposition").value,
                watering: document.querySelector("#arrosage").value,
                quantity: document.querySelector("#quantite").value,
                price: document.querySelector("#prix").value,
                image: document.querySelector("#image").value
                
            };
            
            console.log("ajouter");
            
            listPlants.push(plante);
            Swal.fire({
                title: "Bravo !",
                text: "Votre plante a été ajoutée avec succès",
                icon: "success",
                confirmButtonText: "OK"
            });
            
            
        } else {


            let plante = {
                
                id: idPlanteModifier,
                
                name: document.querySelector("#nom").value,
                scientificName: document.querySelector("#nomScientifique").value,
                category: document.querySelector("#categorie").value,
                exposition: document.querySelector("#exposition").value,
                watering: document.querySelector("#arrosage").value,
                quantity: document.querySelector("#quantite").value,
                price: document.querySelector("#prix").value,
                image: document.querySelector("#image").value
                
            };
            
            console.log("Modifier");
            
            let indexRech = listPlants.findIndex(
                plante => plante.id == idPlanteModifier
            );
            
            if (indexRech === -1) return;
            
            listPlants[indexRech] = plante;
            Swal.fire({
                title: "Bravo !",
                text: "Votre plante a été modifer avec succes",
                icon: "success",
                confirmButtonText: "OK"
            });
            
        }
        
        savePlante(listPlants);
        idPlanteModifier = null;
        
        formaile.reset();
        
        dialgue.close();
        statistiquePlanles()
        
        afficherPlants("Tous");

        
    });
    
}
function validationFormulaire() {

    let nom = document.querySelector("#nom").value.trim();
    let nomScientifique = document.querySelector("#nomScientifique").value.trim();
    let categorie = document.querySelector("#categorie").value.trim();
    let exposition = document.querySelector("#exposition").value.trim();
    let arrosage = document.querySelector("#arrosage").value.trim();
    let quantite = document.querySelector("#quantite").value;
    let prix = document.querySelector("#prix").value;

    
    let nomRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    let scientifiqueRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    let texteRegex = /^[a-zA-ZÀ-ÿ\s'-]+$/;
    
    if (!nomRegex.test(nom)) {
        console.log("Nom ne valide pas");
        return false;
    };
    
    if (!scientifiqueRegex.test(nomScientifique)) {
        console.log("Nom scientifique ne valide pas");
        return false;
    };
    
    if (!texteRegex.test(categorie)) {
        console.log("Catégorie ne valide pas");
        return false;
    };
    
    if (!texteRegex.test(exposition)) {
        console.log("Exposition  ne valide pas");
        return false;
    };
    
    if (!nomRegex.test(arrosage)) {
        console.log("Arrosage ne valide pas");
        return false;
    };
    
    if (quantite === "" || Number(quantite) < 0) {
        return false;
    };
    
    if (prix === "" || Number(prix) < 0) {
        return false;
    };
    return true;
};



function setCatigory() {
    let listFiltreCategorie = document.querySelector("#filtreCategorie");
    console.log(listFiltreCategorie);
    let listPlants = getPlantes();

    let categoryList = ["Tous"];

    listPlants.forEach(plante => {
        if (!categoryList.includes(plante.category)) {
            categoryList.push(plante.category);
        }
    });

    console.log(categoryList);
    listFiltreCategorie.innerHTML = "";
    categoryList.forEach(cate => {
        listFiltreCategorie.innerHTML += `
            <option value="${cate}">${cate}</option>
        `;

    });

    return categoryList;

};

function filtreCategorie() {
    let listFiltreCategorie = document.querySelector("#filtreCategorie");

    listFiltreCategorie.addEventListener("change", () => {
        let categorySelected = listFiltreCategorie.value;

        afficherPlants(categorySelected);
    });
}
function setTriPlanles() {
    let choiseTriPlantes = document.querySelector("#triPlantes");

    let listPlants = getPlantes();
    choiseTriPlantes.addEventListener("change", () => {

        let triSelected = choiseTriPlantes.value;

        if (triSelected === "nomCroissant") {
            listPlants.sort((a, b) => a.name.localeCompare(b.name));
        }else if (triSelected === "nomDecroissant") {
            listPlants.sort((a, b) => b.name.localeCompare(a.name));
        }else if (triSelected === "prixCroissant") {
            listPlants.sort((a, b) => Number(a.price) - Number(b.price));
        }else if (triSelected === "prixDecroissant") {
            listPlants.sort((a, b) => Number(b.price) - Number(a.price));
        }else if (triSelected === "quantiteCroissante") {
            listPlants.sort((a, b) => Number(a.quantity) - Number(b.quantity));
        }else if (triSelected === "quantiteDecroissante") {
            listPlants.sort((a, b) => Number(b.quantity) - Number(a.quantity));
        }else if (triSelected === "defaut") {
            return listPlants ;
        }

        console.log(listPlants);
        afficherPlants("Tous",listPlants);
    });
};
function inputRechirchPlantes() {
    let tablePlantesRecherch = [];
    let searchPlantes = document.querySelector("#champRecherchePlante");

    searchPlantes.addEventListener("input", () => {

        let listPlants = getPlantes();

        let valeur = searchPlantes.value.toLowerCase();

        tablePlantesRecherch = listPlants.filter(plante => plante.name.toLowerCase().includes(valeur));

        console.log(tablePlantesRecherch);
        afficherPlants("Tous",tablePlantesRecherch);
    });
}

function statistiquePlanles() {


    let listPlants = getPlantes();
    console.log(setCatigory());

    let totalPlante = document.querySelector(".nombreTotalPlantes");
    let CATEGORIES = document.querySelector(".nombreCategories");
    let valeurStockSold = document.querySelector(".valeurStock");
    let StockCritique = document.querySelector(".nombreStockCritique");




    let total = listPlants.length;
    let categories = setCatigory().length-1;


    let valeurStock = listPlants.reduce((total,plante) => {
        return total + (Number(plante.price)*Number(plante.quantity));
    },0);


   


    
    let stockCritique = listPlants.filter((plante) => plante.quantity <= 5);


    totalPlante.innerHTML = `
        <h3>Total plantes</h3>
        <p>${total}</p>
    `;

    CATEGORIES.innerHTML = `
        <h3>Catégories</h3>
        <p>${categories}</p>
    `;

    valeurStockSold.innerHTML = `
        <h3>Valeur du stock</h3>
        <p>${valeurStock} DH</p>
    `;

    StockCritique.innerHTML = `
        <h3>Stock critique</h3>
        <p>${stockCritique.length}</p>
    `;
    
}

async function init(){
    inputRecharcherVilleMeteo(); 
    //=================================
    if (getPlantes().length === 0) {
        let listPlants = await fetchPlants();
        savePlante(listPlants);    
    }

    afficherPlants("Tous");
    btnAction();
    ajouterPlante();
    setCatigory();
    filtreCategorie(); 
    setTriPlanles();
    inputRechirchPlantes();
};
init();