const lightChainPaths = {
    Kugelige: [
        "M 46 19 Q 50 25 54 19",
        "M 42 32 Q 50 41 58 32",
        "M 37 46 Q 50 57 63 45",
        "M 33 60 Q 50 73 67 59",
        "M 32 75 Q 50 88 68 74"
    ],

    Elegante: [
        "M 48 18 Q 50 22 52 18",
        "M 45 30 Q 50 36 55 30",
        "M 43 43 Q 50 51 57 43",
        "M 41 56 Q 50 66 59 56",
        "M 39 69 Q 50 81 61 69",
        "M 37 82 Q 50 90 63 82"
    ],

    Wilde: [
        "M 44 21 Q 49 25 57 22",
        "M 37 34 Q 48 43 61 34",
        "M 31 43 Q 48 53 67 46",
        "M 30 59 Q 48 66 67 65",
        "M 31 77 Q 47 67 63 75"
    ],

    Verschneite: [
        "M 47 19 Q 50 24 53 19",
        "M 43 31 Q 50 39 57 31",
        "M 39 45 Q 50 55 61 45",
        "M 36 59 Q 50 70 64 59",
        "M 33 73 Q 50 84 67 73"
    ]
};

const lightChainLayer = document.getElementById("light-chain-layer");
const svgNamespace = "http://www.w3.org/2000/svg";

function renderLightChain(treeType, lightColor, isEnabled = true) {
    lightChainLayer.replaceChildren();

    const paths = lightChainPaths[treeType];

    if (!paths || !lightColor) return;

    lightChainLayer.setAttribute("viewBox", "0 0 100 100");
    lightChainLayer.setAttribute("preserveAspectRatio", "none");
    lightChainLayer.style.setProperty("--light-color", lightColor);

    paths.forEach((pathData, rowIndex) => {
        const path = document.createElementNS(svgNamespace, "path");

        path.setAttribute("d", pathData);
        path.setAttribute("fill", "none");
        path.setAttribute("stroke", "#142019");
        path.setAttribute("stroke-width", "0.25");

        lightChainLayer.appendChild(path);

        const pathLength = path.getTotalLength();
        const bulbCount = Math.max(4, Math.ceil(pathLength / 3));

        for (let i = 0; i < bulbCount; i++) {
            const distance = pathLength * i / (bulbCount - 1);
            const point = path.getPointAtLength(distance);

            const bulb = document.createElementNS(svgNamespace, "circle");

            bulb.setAttribute("cx", point.x);
            bulb.setAttribute("cy", point.y);
            const layerWidth = lightChainLayer.clientWidth;
            const layerHeight = lightChainLayer.clientHeight;

            bulb.setAttribute("r", "0.45");

            bulb.setAttribute(
                "transform",
                `translate(${point.x} ${point.y})
     scale(${layerHeight / layerWidth} 1)
     translate(${-point.x} ${-point.y})`
            );
            bulb.classList.add("light-bulb");
            bulb.classList.toggle("is-off", !isEnabled);

            bulb.style.animationDelay =
                `${-(i * 0.17 + rowIndex * 0.35)}s`;

            lightChainLayer.appendChild(bulb);
        }
    });
}