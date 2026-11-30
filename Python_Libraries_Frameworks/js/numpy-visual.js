
const svg = d3.select("#numpyGraph");

// Complete diagram dimensions
const WIDTH = 1400;
const HEIGHT = 650;

svg.attr("viewBox", `0 0 ${WIDTH} ${HEIGHT}`);

let currentResult = null;

// Workspace
const workspace = svg.append("g").attr("id", "workspace");
const connectionLayer = workspace.append("g");
const nodeLayer = workspace.append("g");

// Arrow marker
const defs = svg.append("defs");

defs.append("marker")
    .attr("id", "connectionArrow")
    .attr("viewBox", "0 0 10 10")
    .attr("refX", 9)
    .attr("refY", 5)
    .attr("markerWidth", 7)
    .attr("markerHeight", 7)
    .attr("orient", "auto")
    .append("path")
    .attr("d", "M 0 0 L 10 5 L 0 10 z")
    .attr("fill", "#8294ff");

// Zoom and pan
const zoom = d3.zoom()
    .scaleExtent([0.55, 1.8])
    .on("zoom", event => {
        workspace.attr("transform", event.transform);
    });

svg.call(zoom);

// --------------------------------------------------
// CURVED CONNECTIONS
// --------------------------------------------------

function drawCurvedConnection(path, delay = 0, color = "#8294ff") {

    const line = connectionLayer.append("path")
        .attr("class", "flow-line")
        .attr("d", path)
        .attr("fill", "none")
        .attr("stroke", color)
        .attr("stroke-width", 2.5)
        .attr("stroke-linecap", "round")
        .attr("marker-end", "url(#connectionArrow)")
        .attr("opacity", 0.9);

    const length = line.node().getTotalLength();

    line
        .attr("stroke-dasharray", length)
        .attr("stroke-dashoffset", length)
        .transition()
        .delay(delay)
        .duration(1100)
        .ease(d3.easeCubicOut)
        .attr("stroke-dashoffset", 0);
}

// --------------------------------------------------
// NODE CREATION
// --------------------------------------------------

function createNode(x, y, w, h, title, subtitle, category) {

    const node = nodeLayer.append("g")
        .attr("class", "visual-node")
        .attr("transform", `translate(${x},${y})`)
        .style("cursor", "pointer");

    node.append("rect")
        .attr("width", w)
        .attr("height", h)
        .attr("rx", 14)
        .attr("fill", "#151d32")
        .attr("stroke", "#6478d9")
        .attr("stroke-width", 1.5);

    node.append("text")
        .attr("x", 16)
        .attr("y", 32)
        .attr("fill", "#ffffff")
        .attr("font-size", 16)
        .attr("font-weight", 600)
        .text(title);

    node.append("text")
        .attr("x", 16)
        .attr("y", 57)
        .attr("fill", "#a8b4d2")
        .attr("font-size", 12)
        .text(subtitle);

    node.append("text")
        .attr("x", 16)
        .attr("y", h - 15)
        .attr("fill", "#8294ff")
        .attr("font-size", 10)
        .text(category || "");

    return node;
}

// --------------------------------------------------
// PYTHON → LIBRARIES → NUMPY
// --------------------------------------------------

function drawPythonContext() {

    createNode(
        30, 260, 180, 100,
        "Python",
        "Programming Language",
        "FOUNDATION"
    );

    createNode(
        250, 260, 210, 100,
        "Python Libraries",
        "Reusable Code Collections",
        "PYTHON ECOSYSTEM"
    );

    createNode(
        500, 260, 180, 100,
        "NumPy",
        "Numerical Computing",
        "ARRAY PROCESSING"
    );

    // Python → Libraries
    drawCurvedConnection(`
        M 210 310
        C 225 310, 235 310, 250 310
    `, 100);

    // Libraries → NumPy
    drawCurvedConnection(`
        M 460 310
        C 475 310, 485 310, 500 310
    `, 250);
}

// --------------------------------------------------
// NUMPY → INPUT A AND INPUT B
// --------------------------------------------------

function drawNumPyBranches() {

    // NumPy → Input A
    drawCurvedConnection(`
        M 680 285
        C 715 285, 680 160, 750 160
    `, 400);

    // NumPy → Input B
    drawCurvedConnection(`
        M 680 335
        C 715 335, 680 480, 750 480
    `, 550);
}

// --------------------------------------------------
// INPUT ARRAY NODES
// --------------------------------------------------

function createArrayNode(x, y, title, values, category) {

    const node = nodeLayer.append("g")
        .attr("class", "visual-node")
        .attr("transform", `translate(${x},${y})`)
        .style("cursor", "pointer");

    node.append("rect")
        .attr("width", 190)
        .attr("height", 120)
        .attr("rx", 14)
        .attr("fill", "#151d32")
        .attr("stroke", "#6478d9")
        .attr("stroke-width", 1.5);

    node.append("text")
        .attr("x", 14)
        .attr("y", 27)
        .attr("fill", "#ffffff")
        .attr("font-size", 15)
        .attr("font-weight", 600)
        .text(title);

    node.append("text")
        .attr("x", 14)
        .attr("y", 47)
        .attr("fill", "#a8b4d2")
        .attr("font-size", 11)
        .text("NumPy Array");

    const shownValues = values.slice(0, 5);
    const cellWidth = Math.min(
        30,
        160 / Math.max(shownValues.length, 1)
    );

    shownValues.forEach((value, index) => {

        const cellX = 14 + index * (cellWidth + 3);

        const cell = node.append("g")
            .attr("class", "value-cell")
            .style("cursor", "pointer");

        cell.append("rect")
            .attr("x", cellX)
            .attr("y", 62)
            .attr("width", cellWidth)
            .attr("height", 30)
            .attr("rx", 5)
            .attr("fill", "#253456")
            .attr("stroke", "#6478d9");

        cell.append("text")
            .attr("x", cellX + cellWidth / 2)
            .attr("y", 82)
            .attr("text-anchor", "middle")
            .attr("fill", "#ffffff")
            .attr("font-size", 11)
            .text(value);
    });

    node.append("text")
        .attr("x", 14)
        .attr("y", 108)
        .attr("fill", "#8294ff")
        .attr("font-size", 10)
        .text(category);
}

// --------------------------------------------------
// INPUTS → OPERATION
// --------------------------------------------------

function drawInputConnections() {

    // Input A → Operation
    drawCurvedConnection(`
        M 940 160
        C 975 160, 955 280, 990 280
    `, 650);

    // Input B → Operation
    drawCurvedConnection(`
        M 940 480
        C 975 480, 955 350, 990 350
    `, 800);
}

// --------------------------------------------------
// OPERATION NODE
// --------------------------------------------------

function drawOperationNode() {

    const node = createNode(
        990, 230, 190, 170,
        "NumPy Operation",
        "Element-wise Computation",
        "PYTHON + NUMPY"
    );

    node.append("text")
        .attr("id", "operationSymbol")
        .attr("x", 95)
        .attr("y", 120)
        .attr("text-anchor", "middle")
        .attr("fill", "#b6a4ff")
        .attr("font-size", 40)
        .attr("font-weight", 600)
        .text("+");
}

// --------------------------------------------------
// OPERATION → OUTPUT
// --------------------------------------------------

function drawOutputConnection() {

    drawCurvedConnection(`
        M 1180 315
        C 1200 315, 1210 315, 1230 315
    `, 950, "#55cba1");
}

// --------------------------------------------------
// OUTPUT NODE
// --------------------------------------------------

function drawOutputNode(values = ["?", "?", "?"]) {

    const node = nodeLayer.append("g")
        .attr("class", "visual-node")
        .attr("transform", "translate(1230,245)")
        .style("cursor", "pointer");

    node.append("rect")
        .attr("width", 160)
        .attr("height", 140)
        .attr("rx", 14)
        .attr("fill", "#15332e")
        .attr("stroke", "#55cba1")
        .attr("stroke-width", 1.8);

    node.append("text")
        .attr("x", 12)
        .attr("y", 30)
        .attr("fill", "#ffffff")
        .attr("font-size", 14)
        .attr("font-weight", 600)
        .text("Output Array");

    node.append("text")
        .attr("x", 12)
        .attr("y", 50)
        .attr("fill", "#a3cdbd")
        .attr("font-size", 10)
        .text("Computed Result");

    const shownValues = values.slice(0, 4);
    const cellWidth = Math.min(
        30,
        130 / Math.max(shownValues.length, 1)
    );

    shownValues.forEach((value, index) => {

        const cellX = 12 + index * (cellWidth + 3);

        const cell = node.append("g")
            .attr("class", "value-cell");

        cell.append("rect")
            .attr("x", cellX)
            .attr("y", 70)
            .attr("width", cellWidth)
            .attr("height", 32)
            .attr("rx", 5)
            .attr("fill", "#205444")
            .attr("stroke", "#55cba1");

        cell.append("text")
            .attr("x", cellX + cellWidth / 2)
            .attr("y", 91)
            .attr("text-anchor", "middle")
            .attr("fill", "#ffffff")
            .attr("font-size", 10)
            .text(value);
    });

    node.append("text")
        .attr("x", 12)
        .attr("y", 125)
        .attr("fill", "#55cba1")
        .attr("font-size", 10)
        .text("RESULT");
}

// --------------------------------------------------
// COMPLETE VISUALIZATION
// --------------------------------------------------

function drawVisualization(arrayA, arrayB, result = null) {

    connectionLayer.selectAll("*").remove();
    nodeLayer.selectAll("*").remove();

    drawPythonContext();

    createArrayNode(
        750, 100,
        "Input Array A",
        arrayA,
        "FIRST INPUT"
    );

    createArrayNode(
        750, 420,
        "Input Array B",
        arrayB,
        "SECOND INPUT"
    );

    drawNumPyBranches();
    drawInputConnections();
    drawOperationNode();
    drawOutputConnection();
    drawOutputNode(result || ["?", "?", "?"]);
}

// --------------------------------------------------
// READ USER INPUT
// --------------------------------------------------

function readArrayInput(id) {

    const input = document.getElementById(id);

    if (!input || !input.value.trim()) {
        throw new Error("Please enter values in both arrays.");
    }

    const values = input.value
        .split(",")
        .map(value => Number(value.trim()));

    if (values.some(value => !Number.isFinite(value))) {
        throw new Error("Please enter valid numbers separated by commas.");
    }

    return values;
}

// --------------------------------------------------
// OPERATION SYMBOL
// --------------------------------------------------

function getOperationSymbol(operation) {

    const symbols = {
        add: "+",
        subtract: "−",
        multiply: "×"
    };

    return symbols[operation] || "+";
}

// --------------------------------------------------
// EXPLANATION
// --------------------------------------------------

function updateStepExplanation(message) {

    const element = document.getElementById("stepExplanation");

    if (element) {
        element.textContent = message;
    }
}

// --------------------------------------------------
// COMPUTATION
// --------------------------------------------------

async function generateVisualization() {

    const button = document.getElementById("generateButton");
    const status = document.getElementById("engineStatus");

    try {

        const arrayA = readArrayInput("arrayA");
        const arrayB = readArrayInput("arrayB");

        if (arrayA.length !== arrayB.length) {
            throw new Error("Both arrays must have the same number of elements.");
        }

        const operation = document.getElementById("operation").value;

        if (button) button.disabled = true;

        drawVisualization(arrayA, arrayB);

        d3.select("#operationSymbol")
            .text(getOperationSymbol(operation));

        updateStepExplanation(
            "NumPy receives two input arrays. Both arrays are connected to the selected mathematical operation."
        );

        let result;

        if (typeof numpyReady !== "undefined" && numpyReady) {

            const output = await runNumPyOperation(
                arrayA,
                arrayB,
                operation
            );

            result = output.result;

        } else {

            // Preview calculation if Python is not ready
            result = arrayA.map((value, index) => {

                if (operation === "add") {
                    return value + arrayB[index];
                }

                if (operation === "subtract") {
                    return value - arrayB[index];
                }

                return value * arrayB[index];
            });
        }

        currentResult = result;

        drawVisualization(arrayA, arrayB, result);

        d3.select("#operationSymbol")
            .text(getOperationSymbol(operation));

        updateStepExplanation(
            "Computation completed. NumPy processed corresponding elements of both input arrays and generated the output array."
        );

        if (status) {
            status.textContent =
                typeof numpyReady !== "undefined" && numpyReady
                    ? "Python + NumPy Ready"
                    : "Preview Mode";
        }

    } catch (error) {

        updateStepExplanation(error.message);
        console.error("NumPy visualization error:", error);

    } finally {

        if (button) {
            button.disabled =
                typeof numpyReady !== "undefined" && !numpyReady;
        }
    }
}

// --------------------------------------------------
// BUTTON EVENT
// --------------------------------------------------

const generateButton = document.getElementById("generateButton");

if (generateButton) {
    generateButton.addEventListener("click", generateVisualization);
}

// --------------------------------------------------
// INITIAL DISPLAY
// --------------------------------------------------

window.addEventListener("load", function () {

    const initialA = [2, 4, 6];
    const initialB = [1, 3, 5];

    drawVisualization(initialA, initialB);

    updateStepExplanation(
        "Explore the complete Python ecosystem. Python provides the foundation, Python Libraries provide reusable functionality, and NumPy processes two input arrays."
    );

});
