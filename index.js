let ajoutClient = document.querySelector(".ajoutClient");

let nomClient =document.querySelector("#nomClient");
let telClient =document.querySelector("#telClient");

ajoutClient.addEventListener("click", ajoutClientF);

function ajoutClientF(e)
{
    // preventDefault(e);
    let nom = nomClient.value;
    let tel = telClient.value;

    if(nom != "" && tel != "")
    {
        let listClient = document.querySelectorAll(".nomClientList");
        // alert(listClient.length);
        if(listClient.length >= 1)
        {
            let i = 0
            let trouver = false;
            for(i = 0; i < listClient.length; i++)
            {
                // alert(listClient[i].parentNode.childNodes[3].innerHTML+"\n"+listClient[i].parentNode.parentNode.childNodes[3].childNodes[1].innerHTML);
                // let quantite = listClient[i].parentNode.parentNode.childNodes[3].childNodes[1].innerHTML;
                let contact = listClient[i].parentNode.childNodes[1].innerHTML;
                if( listClient[i].innerHTML == nom && contact == tel)
                {
                    let q = parseInt(listClient[i].parentNode.parentNode.childNodes[1].childNodes[0].innerHTML);
                    listClient[i].parentNode.parentNode.childNodes[1].childNodes[0].innerHTML = q+1+"";
                    trouver = true;
                    break;
                }
            }
            if(!trouver)
            {
                let boiteListeF = document.createElement("div");
                boiteListeF.className = "boiteListe";
    // =====================================================================
                let eltListClientF = document.createElement("div");
                eltListClientF.className = "eltListClient";
    
                let nomClientListF = document.createElement("p");
                nomClientListF.className = "nomClientList";
                nomClientListF.innerHTML = nom;
                let telClientListF = document.createElement("p");
                telClientListF.className = "telClientList";
                telClientListF.innerHTML = tel;
    
                eltListClientF.appendChild(nomClientListF);
                eltListClientF.appendChild(telClientListF);
    
    // =======================================================================
                let boiteQuantiteF = document.createElement("div");
                boiteQuantiteF.className = "boiteQuantite";
    
                let quantiteF = document.createElement("div");
                quantiteF.className = "quantite";
                quantiteF.innerHTML = "1";
                boiteQuantiteF.appendChild(quantiteF);
    // ====================================================================

    let deletBtn = document.createElement("div");
    deletBtn.className = "deletBtn";
    deletBtn.addEventListener("click",deletElt);
    deletBtn.innerHTML = " X";

    // ===============================================================
                boiteListeF.appendChild(eltListClientF);
                boiteListeF.appendChild(boiteQuantiteF);
                boiteListeF.appendChild(deletBtn);
                document.querySelector(".listClient").appendChild(boiteListeF);
            }
        }
        else
        {
            let boiteListeF = document.createElement("div");
            boiteListeF.className = "boiteListe";
// =====================================================================
            let eltListClientF = document.createElement("div");
            eltListClientF.className = "eltListClient";

            let nomClientListF = document.createElement("p");
            nomClientListF.className = "nomClientList";
            nomClientListF.innerHTML = nom;
            let telClientListF = document.createElement("p");
            telClientListF.className = "telClientList";
            telClientListF.innerHTML = tel;

            eltListClientF.appendChild(nomClientListF);
            eltListClientF.appendChild(telClientListF);

// =======================================================================
            let boiteQuantiteF = document.createElement("div");
            boiteQuantiteF.className = "boiteQuantite";

            let quantiteF = document.createElement("div");
            quantiteF.className = "quantite";
            quantiteF.innerHTML = "1";
            boiteQuantiteF.appendChild(quantiteF);
            // ====================================================================
        
            let deletBtn = document.createElement("div");
            deletBtn.className = "deletBtn";
            deletBtn.addEventListener("click",deletElt);
            deletBtn.innerHTML = " X";
        
            // ===============================================================
                        boiteListeF.appendChild(eltListClientF);
                        boiteListeF.appendChild(boiteQuantiteF);
                        boiteListeF.appendChild(deletBtn);
            document.querySelector(".listClient").appendChild(boiteListeF);
        }
    }
    else{
        alert("Remplisez tous les champs")
    }
}


let Enregistrer = document.querySelector(".Enregistrer");
Enregistrer.addEventListener("click", printDiv);
function printDiv() {
    var divContents = document.querySelector(".listClient");

    var listClient = document.createElement("div");
    listClient.className = "listClient";
    listClient.style.width = "90%";
    listClient.style.flexDirection = "column";
    listClient.innerHTML = divContents.innerHTML;

    var btIns = document.createElement("div");
    btIns.appendChild(listClient);

    var eltWidth = divContents.style.width;
    var eltHeight = divContents.style.height;
    var a = window.open('', '', 'height=900px, width=400px');
    // var a = window.open('', '', 'height='+eltHeight+', width='+eltWidth+'');
    a.document.write('<html>');
    a.document.write('<head><link rel="stylesheet" href="index.css"> <link rel="stylesheet" href="home.css"></head>')
    a.document.write('<body >');
    a.document.write(btIns.innerHTML);
    a.document.write('</body></html>');
    a.print();
    // a.close();
}

function deletElt(e)
{
    this.parentNode.remove();
}