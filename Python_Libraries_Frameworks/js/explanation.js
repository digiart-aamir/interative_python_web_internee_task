
// =====================================
// SIDEBAR ELEMENTS
// =====================================

const sidebar = document.getElementById("explanationSidebar");

const sidebarTitle = document.getElementById("explanationTitle");

const sidebarText = document.getElementById("explanationText");

const sidebarCategory = document.getElementById("explanationCategory");

const closeButton = document.getElementById("closeExplanation");

const graph = document.getElementById("numpyGraph");


// =====================================
// COMPONENT EXPLANATIONS
// =====================================

const explanations = {

    "PYTHON": {
        category: "PROGRAMMING LANGUAGE",
        title: "Python",
        text: "Python is a high-level programming language used to develop applications, automate tasks, analyze data and build AI systems. Python provides the foundation on which libraries such as NumPy operate."
    },

    "PYTHON LIBRARIES": {
        category: "PYTHON ECOSYSTEM",
        title: "Python Libraries",
        text: "Python libraries are collections of pre-written code that provide reusable functionality. Instead of writing every operation from scratch, developers use libraries to perform specific tasks. NumPy is one of the libraries designed for numerical computing."
    },

    "NUMPY": {
        category: "NUMERICAL COMPUTING",
        title: "NumPy",
        text: "NumPy stands for Numerical Python. It provides multidimensional arrays and efficient mathematical operations. It allows developers to perform operations on complete arrays without writing a separate loop for every element."
    },

    "INPUT ARRAY A": {
        category: "COMPUTATION INPUT",
        title: "Input Array A",
        text: "This is the first NumPy array. Each value has an index, starting from zero. NumPy uses these indexed values during element-wise operations."
    },

    "INPUT ARRAY B": {
        category: "COMPUTATION INPUT",
        title: "Input Array B",
        text: "This is the second NumPy array. NumPy matches its elements with the corresponding positions in Array A when performing element-wise calculations."
    },

    "NUMPY OPERATION": {
        category: "ARRAY COMPUTATION",
        title: "NumPy Operation",
        text: "This component performs the selected mathematical operation. Addition, subtraction and multiplication are applied to corresponding elements of both arrays."
    },

    "OUTPUT ARRAY": {
        category: "COMPUTATION RESULT",
        title: "Output Array",
        text: "This array contains the result returned by the NumPy computation. Each output value is calculated using the corresponding elements of the input arrays."
    }
};


// =====================================
// OPEN SIDEBAR
// =====================================

function openExplanation(title, customText = null) {

    const key = title.trim().toUpperCase();

    const information = explanations[key];

    if (information) {

        sidebarCategory.textContent = information.category;

        sidebarTitle.textContent = information.title;

        sidebarText.textContent = information.text;

    } else {

        sidebarCategory.textContent = "NUMPY COMPONENT";

        sidebarTitle.textContent = title;

        sidebarText.textContent =
            customText ||
            "This component is part of the NumPy computation visualization.";
    }

    sidebar.classList.add("active");

    sidebar.setAttribute("aria-hidden", "false");
}


// =====================================
// CLOSE SIDEBAR
// =====================================

function closeExplanation() {

    sidebar.classList.remove("active");

    sidebar.setAttribute("aria-hidden", "true");

}

closeButton.addEventListener("click", closeExplanation);


// =====================================
// CLICK ON VISUALIZATION NODES
// =====================================

graph.addEventListener("click", function (event) {

    const clickedNode = event.target.closest(".visual-node");

    const clickedCell = event.target.closest(".value-cell");


    // Individual array value clicked
    if (clickedCell) {

        const value = clickedCell.querySelector("text");

        const valueText = value ? value.textContent : "Value";

        openExplanation(
            "Array Element",
            "This array element contains the value " +
            valueText +
            ". Each element has a specific index and participates in the NumPy computation."
        );

        return;
    }


    // Main component clicked
    if (clickedNode) {

        const heading = clickedNode.querySelector("text");

        if (!heading) return;

        const title = heading.textContent.trim();

        openExplanation(title);

    }

});
