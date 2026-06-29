function renderHeader() {
    var header = document.querySelector("header");
    if (header) {
        header.innerHTML = "<h1>UFAD - Uni\u00e3o das Associa\u00e7\u00f5es de Futebol do Discord</h1>";
    }
}

function renderNav(activePage) {
    var nav = document.querySelector("nav");
    if (!nav) return;

    var links = [
        { href: "index.html", label: "Home" },
        { href: "Sobre.html", label: "Sobre" },
        { href: "ranking.html", label: "Ranking" },
        { href: "#contact", label: "Contato (sem conte\u00fado)" }
    ];

    nav.innerHTML = links.map(function (link) {
        return '<a href="' + link.href + '">' + link.label + "</a>";
    }).join("");
}

function renderFooter() {
    var footer = document.querySelector("footer");
    if (footer) {
        footer.innerHTML = "<p>&copy; 2024 UFAD. Todos os direitos reservados.</p>";
    }
}

function initComponents(activePage) {
    renderHeader();
    renderNav(activePage);
    renderFooter();
}
