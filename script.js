let authenticated = false;

// Connexion
const DEMO_ACCOUNT = "4500446014437887";
const DEMO_PASS = "1818001";

function login() {
    const acc = document.getElementById("account").value.trim();
    const pwd = document.getElementById("password").value.trim();
    const msg = document.getElementById("loginMessage");

    if (acc === DEMO_ACCOUNT && pwd === DEMO_PASS) {
        authenticated = true;
        msg.textContent = "";
        showPage("dashboard");
    } else {
        authenticated = false;
        msg.style.color = "red";
        msg.textContent = "Identifiants incorrects.";
    }
}

// Déconnexion
function deconnexion(){
    authenticated = false;
    document.getElementById("account").value = "";
    document.getElementById("password").value = "";
    showPage("accueil");
}

// Navigation pages
const pages = [
    "accueil",
    "login",
    "dashboard",
    "assurance",
    "epargne",
    "credits",
    "historique"
];

function showPage(id){
    if ((id !== "accueil" && id !== "login") && !authenticated){
        id = "login";
        alert("Connexion requise");
    }

    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(id).classList.add('active');
}

function nextPage(){
    const current = document.querySelector('.page.active').id;
    let i = pages.indexOf(current);
    if(i < pages.length-1) i++;
    showPage(pages[i]);
}

function previousPage(){
    const current = document.querySelector('.page.active').id;
    let i = pages.indexOf(current);
    if(i > 0) i--;
    showPage(pages[i]);
}