const API_BASE_URL = "http://localhost:5271/api";

async function loadTreeDesigns() {
    try {
        const response = await fetch(`${API_BASE_URL}/tree-designs`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const treeDesigns = await response.json();

        console.log("Gespeicherte Weihnachtsbäume:", treeDesigns);
    } catch (error) {
        console.error("Fehler beim Laden der Weihnachtsbäume:", error);
    }
}

loadTreeDesigns();

// Tree selection

const treeImages = {
    Kugelige: "assets/trees/kugelige.webp",
    Elegante: "assets/trees/elegante.webp",
    Wilde: "assets/trees/wilde.webp",
    Verschneite: "assets/trees/verschneite.webp"
};

const treeButtons = document.querySelectorAll("[data-tree-type]");
const treeImage = document.getElementById("tree-image");

let selectedTreeType = "Kugelige";

function selectTree(treeType) {
    selectedTreeType = treeType;

    treeImage.src = treeImages[treeType];
    treeImage.alt = `Die ${treeType}`;

    treeButtons.forEach(button => {
        const isActive = button.dataset.treeType === treeType;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

treeButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectTree(button.dataset.treeType);
    });
});

selectTree(selectedTreeType);