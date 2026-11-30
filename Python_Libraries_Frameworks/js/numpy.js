
/* =====================================
   NUMPY INTERACTIVE VISUALIZER
===================================== */

// SVG namespace
const svgNS = "http://www.w3.org/2000/svg";

// Get HTML elements
const graph = document.getElementById("graph");
const connections = document.getElementById("connections");
const nodes = document.getElementById("nodes");
const selectedInfo = document.getElementById("selectedInfo");


// =====================================
// 1. NUMPY TOPIC DATA
// =====================================

const topics = [

    {
        id: "creation",
        title: "Array Creation",
        subtitle: "np.array()",
        x: 450,
        y: 105,

        description:
            "Array creation converts Python lists or other data into NumPy arrays.",

        example:
            "arr = np.array([10, 20, 30])",

        output:
            "[10 20 30]"
    },

    {
        id: "dimensions",
        title: "Array Dimensions",
        subtitle: "1D • 2D • 3D",
        x: 700,
        y: 200,

        description:
            "NumPy supports one-dimensional, two-dimensional and higher-dimensional arrays.",

        example:
            "arr = np.array([[1, 2], [3, 4]])",

        output:
            "[[1 2]\n [3 4]]"
    },

    {
        id: "indexing",
        title: "Indexing",
        subtitle: "Access Elements",
        x: 700,
        y: 425,

        description:
            "Indexing allows you to access an individual array element using its position.",

        example:
            "arr = np.array([10, 20, 30])\nprint(arr[1])",

        output:
            "20"
    },

    {
        id: "slicing",
        title: "Slicing",
        subtitle: "Select Ranges",
        x: 450,
        y: 530,

        description:
            "Slicing extracts a selected range of elements from a NumPy array.",

        example:
            "arr = np.array([10, 20, 30, 40])\nprint(arr[1:3])",

        output:
            "[20 30]"
    },

    {
        id: "operations",
        title: "Array Operations",
        subtitle: "Add • Multiply",
        x: 200,
        y: 425,

        description:
            "NumPy performs mathematical operations element-wise on array values.",

        example:
            "arr = np.array([10, 20, 30])\nprint(arr * 2)",

        output:
            "[20 40 60]"
    },

    {
        id: "broadcasting",
        title: "Broadcasting",
        subtitle: "Shape Compatibility",
        x: 200,
        y: 200,

        description:
            "Broadcasting allows operations between arrays with compatible shapes and scalar values.",

        example:
            "arr = np.array([1, 2, 3])\nprint(arr + 10)",

        output:
            "[11 12 13]"
    }

];


// =====================================
// 2. SVG ELEMENT CREATOR
// =====================================

function createSVGElement(tag, attributes = {}) {

    const element = document.createElementNS(svgNS, tag);

    Object.entries(attributes).forEach(([key, value]) => {

        element.setAttribute(key, value);

    });

    return element;

}


// =====================================
// 3. CREATE CONNECTING LINES
// =====================================

function drawConnections() {

    topics.forEach(topic => {

        // Curved connection from center to topic
        const centerX = 450;
        const centerY = 310;

        const midX = (centerX + topic.x) / 2;
        const midY = (centerY + topic.y) / 2;

        const curve = createSVGElement("path", {

            d: `M ${centerX} ${centerY}
                Q ${midX} ${midY}
                ${topic.x} ${topic.y}`,

            class: "connection",
            "data-topic": topic.id

        });

        connections.appendChild(curve);

    });

}


// =====================================
// 4. CREATE CENTER NODE
// =====================================

function createCenterNode() {

    const circle = createSVGElement("circle", {

        cx: 450,
        cy: 310,
        r: 75,
        class: "center-circle"

    });

    nodes.appendChild(circle);


    const title = createSVGElement("text", {

        x: 450,
        y: 305,
        class: "center-title"

    });

    title.textContent = "NumPy";

    nodes.appendChild(title);


    const subtitle = createSVGElement("text", {

        x: 450,
        y: 330,
        class: "center-subtitle"

    });

    subtitle.textContent = "Numerical Python";

    nodes.appendChild(subtitle);

}


// =====================================
// 5. CREATE TOPIC NODES
// =====================================

function createTopicNode(topic) {

    const group = createSVGElement("g", {

        class: "graph-node",
        tabindex: "0",
        role: "button",
        "aria-label": topic.title,
        "data-topic": topic.id

    });


    // Node background
    const rect = createSVGElement("rect", {

        x: topic.x - 90,
        y: topic.y - 38,

        width: 180,
        height: 76,

        rx: 14,
        class: "node-circle"

    });


    // Topic heading
    const title = createSVGElement("text", {

        x: topic.x,
        y: topic.y - 5,
        class: "node-title"

    });

    title.textContent = topic.title;


    // Topic subtitle
    const subtitle = createSVGElement("text", {

        x: topic.x,
        y: topic.y + 18,
        class: "node-subtitle"

    });

    subtitle.textContent = topic.subtitle;


    group.appendChild(rect);
    group.appendChild(title);
    group.appendChild(subtitle);


    // Mouse click
    group.addEventListener("click", () => {

        selectTopic(topic);

    });


    // Keyboard accessibility
    group.addEventListener("keydown", event => {

        if (event.key === "Enter" || event.key === " ") {

            event.preventDefault();
            selectTopic(topic);

        }

    });


    nodes.appendChild(group);

}


// =====================================
// 6. NODE SELECTION
// =====================================

function selectTopic(topic) {

    // Remove old active selection
    document.querySelectorAll(".graph-node")
        .forEach(node => node.classList.remove("active"));

    document.querySelectorAll(".connection")
        .forEach(line => line.classList.remove("active"));


    // Highlight selected node
    const selectedNode = nodes.querySelector(
        `[data-topic="${topic.id}"]`
    );

    const selectedLine = connections.querySelector(
        `[data-topic="${topic.id}"]`
    );

    selectedNode?.classList.add("active");
    selectedLine?.classList.add("active");


    // Display selected topic information
    selectedInfo.innerHTML = `

        <p class="info-label">SELECTED CONCEPT</p>

        <h2>${topic.title}</h2>

        <p>${topic.description}</p>

        <pre><code>${topic.example}</code></pre>

        <p class="info-label">EXPECTED OUTPUT</p>

        <pre><code>${topic.output}</code></pre>

    `;

}


// =====================================
// 7. INITIALIZE VISUALIZATION
// =====================================

function initializeVisualizer() {

    drawConnections();

    createCenterNode();

    topics.forEach(topic => {

        createTopicNode(topic);

    });

}

initializeVisualizer();


// =====================================
// 8. ZOOM CONTROLS
// =====================================

const zoomIn = document.getElementById("zoomIn");
const zoomOut = document.getElementById("zoomOut");
const resetZoom = document.getElementById("resetZoom");

const initialView = {
    x: 0,
    y: 0,
    width: 900,
    height: 620
};

let view = { ...initialView };


function updateView() {

    graph.setAttribute(
        "viewBox",
        `${view.x} ${view.y} ${view.width} ${view.height}`
    );

}


function zoom(factor) {

    const newWidth = view.width * factor;
    const newHeight = view.height * factor;

    // Prevent excessive zoom
    if (newWidth < 350 || newWidth > 1800) return;

    const centerX = view.x + view.width / 2;
    const centerY = view.y + view.height / 2;

    view.width = newWidth;
    view.height = newHeight;

    view.x = centerX - newWidth / 2;
    view.y = centerY - newHeight / 2;

    updateView();

}


// Zoom buttons
zoomIn.addEventListener("click", () => zoom(0.8));

zoomOut.addEventListener("click", () => zoom(1.25));


// Reset view
resetZoom.addEventListener("click", () => {

    view = { ...initialView };

    updateView();

});


// Mouse wheel zoom
graph.addEventListener("wheel", event => {

    event.preventDefault();

    zoom(event.deltaY < 0 ? 0.9 : 1.1);

}, { passive: false });


// =====================================
// 9. DRAG AND MOVE GRAPH
// =====================================

let dragging = false;

let startX = 0;
let startY = 0;

let startViewX = 0;
let startViewY = 0;


graph.addEventListener("pointerdown", event => {

    // Don't drag when selecting a topic node
    if (event.target.closest(".graph-node")) return;

    dragging = true;

    startX = event.clientX;
    startY = event.clientY;

    startViewX = view.x;
    startViewY = view.y;

    graph.classList.add("dragging");

    graph.setPointerCapture(event.pointerId);

});


graph.addEventListener("pointermove", event => {

    if (!dragging) return;

    const rect = graph.getBoundingClientRect();

    const dx = (event.clientX - startX) *
        view.width / rect.width;

    const dy = (event.clientY - startY) *
        view.height / rect.height;

    view.x = startViewX - dx;
    view.y = startViewY - dy;

    updateView();

});


function stopDragging() {

    dragging = false;

    graph.classList.remove("dragging");

}


graph.addEventListener("pointerup", stopDragging);

graph.addEventListener("pointercancel", stopDragging);

graph.addEventListener("lostpointercapture", stopDragging);
