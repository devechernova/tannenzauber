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