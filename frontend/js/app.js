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

// Decoration selection

const decorationOptions = document.getElementById("decoration-options");
const colorOptions = document.getElementById("color-options");

let selectedDecorationCategory = null;
let selectedDecorationVariant = null;

function selectDecorationVariant(category, variant) {
    selectedDecorationVariant = {
        type: variant.type || category.type,
        color: variant.color,
        image: variant.image
            ? `assets/decorations/${category.folder}/${variant.image}`
            : null,
        lightColor: variant.lightColor || null
    };

    const variantButtons = colorOptions.querySelectorAll(
        ".decoration-variant"
    );

    variantButtons.forEach(button => {
        const isActive =
            button.dataset.type === selectedDecorationVariant.type &&
            button.dataset.color === selectedDecorationVariant.color;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
}

function renderDecorationCategories() {
    decorationOptions.replaceChildren();

    decorationCatalog.forEach(category => {
        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("decoration-category");
        button.dataset.category = category.type;
        if (category.preview) {
            const image = document.createElement("img");

            image.src = `assets/decorations/${category.preview}`;
            image.alt = "";
            image.classList.add("decoration-category-image");

            button.appendChild(image);
        } else if (category.type === "LightChain") {
            const lightPreview = document.createElement("span");

            lightPreview.classList.add("light-chain-preview");
            lightPreview.setAttribute("aria-hidden", "true");

            for (let i = 0; i < 5; i++) {
                const light = document.createElement("span");

                light.classList.add("preview-light");
                lightPreview.appendChild(light);
            }

            button.appendChild(lightPreview);
        }

        const label = document.createElement("span");

        label.classList.add("decoration-category-label");
        label.textContent = category.name;

        button.appendChild(label);
        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            selectDecorationCategory(category.type);
        });

        decorationOptions.appendChild(button);
    });
}

function selectDecorationCategory(categoryType) {
    selectedDecorationCategory = categoryType;
    selectedDecorationVariant = null;

    const categoryButtons = decorationOptions.querySelectorAll(
        ".decoration-category"
    );

    categoryButtons.forEach(button => {
        const isActive = button.dataset.category === categoryType;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    renderDecorationVariants(categoryType);
}

function renderDecorationVariants(categoryType) {
    colorOptions.replaceChildren();

    const category = decorationCatalog.find(
        item => item.type === categoryType
    );

    if (!category) {
        return;
    }

    category.variants.forEach(variant => {
        const button = document.createElement("button");

        button.type = "button";
        button.classList.add("decoration-variant");
        button.dataset.type = variant.type || category.type;
        button.dataset.color = variant.color;
        button.title = variant.name || variant.color;
        button.setAttribute("aria-label", variant.name || variant.color);

        if (variant.image) {
            const image = document.createElement("img");

            image.src = `assets/decorations/${category.folder}/${variant.image}`;
            image.alt = "";
            image.classList.add("decoration-variant-image");

            button.appendChild(image);
        } else if (variant.lightColor) {
            const light = document.createElement("span");

            light.classList.add("light-color-preview");
            light.style.setProperty("--light-color", variant.lightColor);

            button.appendChild(light);
        }

        button.setAttribute("aria-pressed", "false");

        button.addEventListener("click", () => {
            selectDecorationVariant(category, variant);
        });

        colorOptions.appendChild(button);
    });
}
renderDecorationCategories();