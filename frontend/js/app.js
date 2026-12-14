const API_BASE_URL = "http://localhost:5271/api";

// Tree selection

const treeImages = {
    Kugelige: "assets/trees/kugelige.webp",
    Elegante: "assets/trees/elegante.webp",
    Wilde: "assets/trees/wilde.webp",
    Verschneite: "assets/trees/verschneite.webp"
};

const treeTopPositions = {
    Kugelige: { x: 0.500, y: 0.055 },
    Elegante: { x: 0.500, y: 0.043 },
    Wilde: { x: 0.510, y: 0.052 },
    Verschneite: { x: 0.500, y: 0.044 }
};

const treeButtons = document.querySelectorAll("[data-tree-type]");
const treeImage = document.getElementById("tree-image");

let selectedTreeType = "Kugelige";
let selectedLightChain = null;

function selectTree(treeType) {
    selectedTreeType = treeType;

    treeImage.src = treeImages[treeType];
    treeImage.alt = `Die ${treeType}`;

    treeButtons.forEach(button => {
        const isActive = button.dataset.treeType === treeType;

        button.classList.toggle("active", isActive);
        button.setAttribute("aria-pressed", String(isActive));
    });
    if (selectedLightChain) {
        renderLightChain(
            selectedTreeType,
            selectedLightChain.lightColor,
            selectedLightChain.isEnabled
        );
    }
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

// Decoration placement

const treeCanvas = document.getElementById("tree-canvas");
const decorationLayer = document.getElementById("decoration-layer");

let placedDecorations = [];
let selectedDecoration = null;


function selectDecorationVariant(category, variant) {
    selectedDecoration = null;

    updateDecorationSettings();
    renderDecorations();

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
    if (selectedDecorationVariant.type === "TreeTopper") {
        addTreeTopper();
    } else if (selectedDecorationVariant.type === "LightChain") {
        selectedLightChain = {
            color: selectedDecorationVariant.color,
            lightColor: selectedDecorationVariant.lightColor,
            isEnabled: true
        };

        renderLightChain(
            selectedTreeType,
            selectedLightChain.lightColor
        );

        updateLightChainControls();
    }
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
    updateDecorationControls();
}

function updateDecorationControls() {
    const isLightChain = selectedDecorationCategory === "LightChain";

    document.getElementById("light-chain-controls").hidden =
        !isLightChain;

    document.querySelectorAll(".decoration-setting-header")
        .forEach(element => {
            element.hidden = isLightChain;
            element.style.display = isLightChain ? "none" : "";
        });

    document.getElementById("decoration-scale").hidden =
        isLightChain;

    document.getElementById("decoration-rotation").hidden =
        isLightChain;

    document.getElementById("remove-decoration").hidden =
        isLightChain;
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

function renderDecorations() {
    decorationLayer.replaceChildren();

    placedDecorations.forEach(decoration => {
        if (!decoration.image) {
            return;
        }

        const image = document.createElement("img");

        image.src = decoration.image;
        image.alt = decoration.type;
        image.classList.add("placed-decoration");
        image.dataset.type = decoration.type;
        image.draggable = false;

        image.style.left = `${decoration.positionX * 100}%`;
        image.style.top = `${decoration.positionY * 100}%`;

        image.style.transform =
            `translate(-50%, -50%) rotate(${decoration.rotation}deg) scale(${decoration.scale})`;

        image.classList.toggle(
            "selected",
            decoration === selectedDecoration
        );

        image.addEventListener("pointerdown", event => {
            startDecorationDrag(event, decoration, image);
        });

        image.addEventListener("click", event => {
            event.stopPropagation();
        });

        decorationLayer.appendChild(image);
    });
}

function addTreeTopper() {
    const position = treeTopPositions[selectedTreeType];

    placedDecorations = placedDecorations.filter(
        decoration => decoration.type !== "TreeTopper"
    );

    const decoration = {
        ...selectedDecorationVariant,
        positionX: position.x,
        positionY: position.y,
        scale: 1,
        rotation: 0
    };

    placedDecorations.push(decoration);
    selectedDecoration = decoration;

    updateDecorationSettings();
    renderDecorations();
}

function addDecoration(event) {
    if (!selectedDecorationVariant) {
        return;
    }

    if (
        selectedDecorationVariant.type === "TreeTopper" ||
        selectedDecorationVariant.type === "LightChain"
    ) {
        return;
    }

    if (event.target.closest(".placed-decoration")) {
        return;
    }

    const rect = decorationLayer.getBoundingClientRect();

    const positionX = (event.clientX - rect.left) / rect.width;
    const positionY = (event.clientY - rect.top) / rect.height;

    const decoration = {
        ...selectedDecorationVariant,
        positionX: positionX,
        positionY: positionY,
        scale: 1,
        rotation: 0
    };

    placedDecorations.push(decoration);
    selectedDecoration = decoration;

    updateDecorationSettings();
    renderDecorations();
}

treeCanvas.addEventListener("click", addDecoration);

function startDecorationDrag(event, decoration, image) {
    if (event.button !== 0) {
        return;
    }

    event.preventDefault();
    event.stopPropagation();

    selectedDecoration = decoration;

    updateDecorationSettings();

    decorationLayer.querySelectorAll(".placed-decoration")
        .forEach(element => {
            element.classList.toggle("selected", element === image);
        });

    const rect = decorationLayer.getBoundingClientRect();

    const offsetX =
        event.clientX - rect.left - decoration.positionX * rect.width;

    const offsetY =
        event.clientY - rect.top - decoration.positionY * rect.height;

    image.setPointerCapture(event.pointerId);

    function moveDecoration(event) {
        const positionX =
            (event.clientX - rect.left - offsetX) / rect.width;

        const positionY =
            (event.clientY - rect.top - offsetY) / rect.height;

        decoration.positionX = Math.max(0, Math.min(1, positionX));
        decoration.positionY = Math.max(0, Math.min(1, positionY));

        image.style.left = `${decoration.positionX * 100}%`;
        image.style.top = `${decoration.positionY * 100}%`;
    }

    function stopDecorationDrag() {
        image.removeEventListener("pointermove", moveDecoration);
        image.removeEventListener("pointerup", stopDecorationDrag);
        image.removeEventListener("pointercancel", stopDecorationDrag);
    }

    image.addEventListener("pointermove", moveDecoration);
    image.addEventListener("pointerup", stopDecorationDrag);
    image.addEventListener("pointercancel", stopDecorationDrag);
}

const removeDecorationButton =
    document.getElementById("remove-decoration");

function removeSelectedDecoration() {
    if (!selectedDecoration) return;

    placedDecorations = placedDecorations.filter(
        decoration => decoration !== selectedDecoration
    );

    selectedDecoration = null;

    updateDecorationSettings();
    renderDecorations();
}

removeDecorationButton.addEventListener(
    "click",
    removeSelectedDecoration
);

const decorationScaleInput = document.getElementById("decoration-scale");
const decorationScaleValue = document.getElementById("decoration-scale-value");

decorationScaleInput.addEventListener("input", () => {
    if (!selectedDecoration) return;

    selectedDecoration.scale = Number(decorationScaleInput.value);
    decorationScaleValue.textContent =
        `${Math.round(selectedDecoration.scale * 100)}%`;

    renderDecorations();
});

const decorationRotationInput = document.getElementById("decoration-rotation");
const decorationRotationValue = document.getElementById("decoration-rotation-value");

decorationRotationInput.addEventListener("input", () => {
    if (!selectedDecoration) return;

    selectedDecoration.rotation = Number(decorationRotationInput.value);
    decorationRotationValue.textContent =
        `${selectedDecoration.rotation}°`;

    renderDecorations();
});

function updateDecorationSettings() {
    const scale = selectedDecoration?.scale ?? 1;
    const rotation = selectedDecoration?.rotation ?? 0;

    decorationScaleInput.value = String(scale);
    decorationScaleValue.textContent =
        `${Math.round(scale * 100)}%`;

    decorationRotationInput.value = String(rotation);
    decorationRotationValue.textContent =
        `${rotation}°`;
}

renderDecorationCategories();

const toggleLightChainButton =
    document.getElementById("toggle-light-chain");

const removeLightChainButton =
    document.getElementById("remove-light-chain");

function updateLightChainControls() {
    toggleLightChainButton.disabled = !selectedLightChain;
    removeLightChainButton.disabled = !selectedLightChain;

    toggleLightChainButton.textContent =
        selectedLightChain?.isEnabled
            ? "Lichter ausschalten"
            : "Lichter einschalten";
}

function toggleLightChain() {
    if (!selectedLightChain) return;

    selectedLightChain.isEnabled = !selectedLightChain.isEnabled;

    renderLightChain(
        selectedTreeType,
        selectedLightChain.lightColor,
        selectedLightChain.isEnabled
    );

    updateLightChainControls();
}

function removeLightChain() {
    selectedLightChain = null;
    selectedDecorationVariant = null;

    renderLightChain(selectedTreeType, null);

    colorOptions.querySelectorAll(".decoration-variant")
        .forEach(button => {
            button.classList.remove("active");
            button.setAttribute("aria-pressed", "false");
        });

    updateLightChainControls();
}

toggleLightChainButton.addEventListener("click", toggleLightChain);
removeLightChainButton.addEventListener("click", removeLightChain);

updateLightChainControls();

// Tree design persistence

const designNameInput = document.getElementById("design-name");
const saveDesignButton = document.getElementById("save-design");

let currentDesignId = null;

function collectDesignData() {
    const decorations = placedDecorations.map(decoration => ({
        type: decoration.type,
        color: decoration.color,
        positionX: decoration.positionX,
        positionY: decoration.positionY,
        scale: decoration.scale,
        rotation: decoration.rotation,
        isEnabled: true
    }));

    if (selectedLightChain) {
        decorations.push({
            type: "LightChain",
            color: selectedLightChain.color,
            positionX: 0,
            positionY: 0,
            scale: 1,
            rotation: 0,
            isEnabled: selectedLightChain.isEnabled
        });
    }

    return {
        name: designNameInput.value.trim(),
        treeType: selectedTreeType,
        decorations: decorations
    };
}

async function saveTreeDesign() {
    const designData = collectDesignData();

    if (!designData.name) {
        alert("Bitte gib deinem Weihnachtsbaum einen Namen.");
        designNameInput.focus();
        return;
    }

    const isNewDesign = currentDesignId === null;

    const url = isNewDesign
        ? `${API_BASE_URL}/tree-designs`
        : `${API_BASE_URL}/tree-designs/${currentDesignId}`;

    saveDesignButton.disabled = true;

    try {
        const response = await fetch(url, {
            method: isNewDesign ? "POST" : "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(designData)
        });

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        if (isNewDesign) {
            const savedDesign = await response.json();
            currentDesignId = savedDesign.id;

            await updateFortuneStatus();

            alert("Dein Weihnachtsbaum wurde erfolgreich gespeichert!");
        } else {
            alert("Deine Änderungen wurden erfolgreich gespeichert!");
        }
    } catch (error) {
        console.error("Fehler beim Speichern:", error);

        alert("Dein Weihnachtsbaum konnte nicht gespeichert werden.");
    } finally {
        saveDesignButton.disabled = false;
    }
}

saveDesignButton.addEventListener("click", saveTreeDesign);

// Saved tree designs

const showDesignsButton = document.getElementById("show-designs");
const savedDesignsDialog = document.getElementById("saved-designs-dialog");
const closeDesignsButton = document.getElementById("close-designs");
const savedDesignsList = document.getElementById("saved-designs-list");
const savedDesignsStatus = document.getElementById("saved-designs-status");

async function loadTreeDesigns() {
    savedDesignsList.replaceChildren();
    savedDesignsStatus.textContent = "Weihnachtsbäume werden geladen ...";

    try {
        const response = await fetch(`${API_BASE_URL}/tree-designs`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const treeDesigns = await response.json();

        if (treeDesigns.length === 0) {
            savedDesignsStatus.textContent =
                "Du hast noch keine Weihnachtsbäume gespeichert.";
            return;
        }

        savedDesignsStatus.textContent = "";

        renderSavedDesigns(treeDesigns);
    } catch (error) {
        console.error("Fehler beim Laden der Weihnachtsbäume:", error);

        savedDesignsStatus.textContent =
            "Deine Weihnachtsbäume konnten nicht geladen werden.";
    }
}

showDesignsButton.addEventListener("click", () => {
    savedDesignsDialog.showModal();
    loadTreeDesigns();
});

closeDesignsButton.addEventListener("click", () => {
    savedDesignsDialog.close();
});

function renderSavedDesigns(treeDesigns) {
    savedDesignsList.replaceChildren();

    treeDesigns.forEach(design => {
        const card = document.createElement("article");
        card.classList.add("saved-design-card");

        const image = document.createElement("img");
        image.src = treeImages[design.treeType];
        image.alt = `Die ${design.treeType}`;
        image.draggable = false;

        const title = document.createElement("h3");
        title.textContent = design.name;

        const date = document.createElement("p");
        date.classList.add("saved-design-date");
        date.textContent = new Date(
            design.createdAt
        ).toLocaleDateString("de-DE");

        const openButton = document.createElement("button");
        openButton.type = "button";
        openButton.textContent = "Öffnen";

        openButton.addEventListener("click", () => {
            openTreeDesign(design.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.textContent = "Löschen";
        deleteButton.classList.add("delete-design-button");

        deleteButton.addEventListener("click", () => {
            deleteTreeDesign(design.id, design.name);
        });

        card.append(image, title, date, openButton, deleteButton);
        savedDesignsList.appendChild(card);
    });
}

async function openTreeDesign(id) {
    savedDesignsStatus.textContent =
        "Weihnachtsbaum wird geladen ...";

    try {
        const response = await fetch(
            `${API_BASE_URL}/tree-designs/${id}`
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const design = await response.json();

        restoreTreeDesign(design);

        savedDesignsStatus.textContent = "";
        savedDesignsDialog.close();
    } catch (error) {
        console.error("Fehler beim Öffnen:", error);

        savedDesignsStatus.textContent =
            "Der Weihnachtsbaum konnte nicht geöffnet werden.";
    }
}

function findDecorationVariant(type, color) {
    for (const category of decorationCatalog) {
        const variant = category.variants.find(item =>
            (item.type || category.type) === type &&
            item.color === color
        );

        if (variant) {
            return {
                type: type,
                color: color,
                image: variant.image
                    ? `assets/decorations/${category.folder}/${variant.image}`
                    : null,
                lightColor: variant.lightColor || null
            };
        }
    }

    return null;
}

function restoreTreeDesign(design) {
    currentDesignId = design.id;
    designNameInput.value = design.name;

    placedDecorations = [];
    selectedDecoration = null;
    selectedDecorationVariant = null;
    selectedLightChain = null;

    selectTree(design.treeType);

    for (const decoration of design.decorations) {
        const variant = findDecorationVariant(
            decoration.type,
            decoration.color
        );

        if (!variant) {
            console.warn("Unbekannte Dekoration:", decoration);
            continue;
        }

        if (decoration.type === "LightChain") {
            selectedLightChain = {
                color: decoration.color,
                lightColor: variant.lightColor,
                isEnabled: decoration.isEnabled
            };
        } else {
            placedDecorations.push({
                ...variant,
                positionX: decoration.positionX,
                positionY: decoration.positionY,
                scale: decoration.scale,
                rotation: decoration.rotation
            });
        }
    }

    renderDecorations();

    renderLightChain(
        selectedTreeType,
        selectedLightChain?.lightColor ?? null,
        selectedLightChain?.isEnabled ?? false
    );

    selectedDecorationCategory = null;

    renderDecorationCategories();
    colorOptions.replaceChildren();

    updateDecorationSettings();
    updateDecorationControls();
    updateLightChainControls();
    updateFortuneStatus();
}

async function deleteTreeDesign(id, name) {
    const confirmed = confirm(
        `Möchtest du den Weihnachtsbaum "${name}" wirklich löschen?`
    );

    if (!confirmed) {
        return;
    }

    try {
        const response = await fetch(
            `${API_BASE_URL}/tree-designs/${id}`,
            {
                method: "DELETE"
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        if (currentDesignId === id) {
            resetTreeDesign();
        }

        await loadTreeDesigns();

        alert("Dein Weihnachtsbaum wurde erfolgreich gelöscht!");
    } catch (error) {
        console.error("Fehler beim Löschen:", error);

        alert("Der Weihnachtsbaum konnte nicht gelöscht werden.");
    }
}

// New tree design
const newDesignButton = document.getElementById("new-design");

function resetTreeDesign() {
    currentDesignId = null;
    designNameInput.value = "";

    placedDecorations = [];
    selectedDecoration = null;
    selectedDecorationCategory = null;
    selectedDecorationVariant = null;
    selectedLightChain = null;

    selectTree("Kugelige");

    renderDecorations();
    renderLightChain(selectedTreeType, null);
    renderDecorationCategories();

    colorOptions.replaceChildren();

    updateDecorationSettings();
    updateDecorationControls();
    updateLightChainControls();
    updateFortuneStatus();
}

newDesignButton.addEventListener("click", () => {
    const confirmed = confirm(
        "Möchtest du einen neuen Weihnachtsbaum gestalten? Nicht gespeicherte Änderungen gehen verloren."
    );

    if (confirmed) {
        resetTreeDesign();
    }
});

// New Year countdown
let newYearTime = null;
let serverTimeOffset = 0;
let countdownInterval = null;

async function initializeCountdown() {
    try {
        const response = await fetch(`${API_BASE_URL}/new-year`);

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const data = await response.json();

        newYearTime = new Date(data.availableAt).getTime();

        serverTimeOffset =
            new Date(data.serverTime).getTime() - Date.now();

        clearInterval(countdownInterval);

        countdownInterval = setInterval(updateCountdown, 1000);

        updateCountdown();
    } catch (error) {
        console.error("Fehler beim Laden des Countdowns:", error);
    }
}

function updateCountdown() {
    if (newYearTime === null) {
        return;
    }

    const currentTime = Date.now() + serverTimeOffset;

    const remainingTime = Math.max(0, newYearTime - currentTime);
    const totalSeconds = Math.ceil(remainingTime / 1000);

    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    document.getElementById("days").textContent =
        String(days).padStart(2, "0");

    document.getElementById("hours").textContent =
        String(hours).padStart(2, "0");

    document.getElementById("minutes").textContent =
        String(minutes).padStart(2, "0");

    document.getElementById("seconds").textContent =
        String(seconds).padStart(2, "0");

    if (remainingTime === 0) {
        clearInterval(countdownInterval);
        startNewYearLightShow();
        document.getElementById("new-year-greeting").hidden = false;
        updateFortuneStatus();
    }
}

initializeCountdown();

// New Year light show
let newYearShowStarted = false;

function startNewYearLightShow() {
    if (newYearShowStarted) {
        return;
    }

    newYearShowStarted = true;

    renderLightChain(selectedTreeType, "#FFD78A", true);

    lightChainLayer.classList.add("new-year-show");
    treeCanvas.classList.add("new-year-show");

    setTimeout(() => {
        lightChainLayer.classList.remove("new-year-show");
        treeCanvas.classList.remove("new-year-show");

        renderLightChain(
            selectedTreeType,
            selectedLightChain?.lightColor ?? null,
            selectedLightChain?.isEnabled ?? false
        );
    }, 30000);
}

// New Year fortune

const fortuneMessage = document.getElementById("fortune-message");
const revealFortuneButton = document.getElementById("reveal-fortune");

async function updateFortuneStatus() {
    const designId = currentDesignId;

    revealFortuneButton.disabled = true;
    fortuneMessage.classList.remove("revealed");

    if (designId === null) {
        fortuneMessage.textContent =
            "Speichere deinen Weihnachtsbaum und entdecke zu Neujahr dein persönliches Geheimnis.";
        return;
    }

    fortuneMessage.textContent = "Dein Geheimnis wird geladen ...";

    try {
        const response = await fetch(
            `${API_BASE_URL}/tree-designs/${designId}/fortune`
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const fortune = await response.json();

        if (currentDesignId !== designId) {
            return;
        }

        if (fortune.isRevealed) {
            fortuneMessage.textContent = fortune.text;
            fortuneMessage.classList.add("revealed");
        } else if (fortune.isAvailable) {
            fortuneMessage.textContent =
                "Es ist so weit! Dein Neujahrsgeheimnis wartet auf dich.";
            revealFortuneButton.disabled = false;
        } else {
            fortuneMessage.textContent =
                "Dein Geheimnis ist sicher verwahrt. Warte bis Neujahr!";
        }
    } catch (error) {
        console.error("Fehler beim Laden des Geheimnisses:", error);

        if (currentDesignId === designId) {
            fortuneMessage.textContent =
                "Dein Geheimnis konnte nicht geladen werden.";
        }
    }
}

async function revealFortune() {
    const designId = currentDesignId;

    if (designId === null) {
        return;
    }

    revealFortuneButton.disabled = true;

    try {
        const response = await fetch(
            `${API_BASE_URL}/tree-designs/${designId}/fortune/reveal`,
            {
                method: "POST"
            }
        );

        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        const fortune = await response.json();

        if (currentDesignId !== designId) {
            return;
        }

        fortuneMessage.textContent = fortune.text;
        fortuneMessage.classList.add("revealed");

    } catch (error) {
        console.error("Fehler beim Öffnen des Geheimnisses:", error);

        if (currentDesignId === designId) {
            alert("Dein Geheimnis konnte nicht geöffnet werden.");
            await updateFortuneStatus();
        }
    }
}

revealFortuneButton.addEventListener("click", revealFortune);