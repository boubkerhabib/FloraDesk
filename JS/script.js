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

        carte.setAttribute("id", plante.id);

        carte.innerHTML = `
            <h3>${plante.name}</h3>

            <img src="${plante.image}" alt="${plante.name}" height="100" width="100">

            <p>${plante.scientificName}</p>
            <p>Catégorie : ${plante.category}</p>
            <p>Exposition : ${plante.exposition}</p>
            <p>Arrosage : ${plante.watering}</p>
            <p>Prix : ${plante.price} DH</p>
            <p>Quantité : ${plante.quantity}</p>
        `;

        conteneurPlantes.append(carte);
    });
}
// .plants[0]


async function init(){
    let listPlants = await fetchPlants();
    afficherPlants(listPlants);
    console.log(listPlants);
};
init();