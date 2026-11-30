
let pyodide = null;
let numpyReady = false;

async function initializeNumPy() {

    const status = document.getElementById("engineStatus");
    const button = document.getElementById("generateButton");

    try {

        status.textContent = "Checking Python runtime...";
        button.disabled = true;

        // Check whether Pyodide loaded from CDN
        if (typeof loadPyodide !== "function") {
            throw new Error(
                "Pyodide did not load. Check your internet connection and CDN script."
            );
        }

        status.textContent = "Loading Python...";

        pyodide = await loadPyodide();

        status.textContent = "Installing NumPy...";

        await pyodide.loadPackage("numpy");

        numpyReady = true;

        status.textContent = "Python + NumPy Ready";
        status.style.color = "#65d99b";

        button.disabled = false;

        console.log("Python and NumPy initialized successfully.");

    } catch (error) {

        numpyReady = false;

        status.textContent = "Engine Error: " + error.message;
        status.style.color = "#ff7070";

        console.error("NumPy initialization error:", error);

    }
}


async function runNumPyOperation(arrayA, arrayB, operation) {

    if (!numpyReady || !pyodide) {
        throw new Error("Python and NumPy are not ready.");
    }

    const allowedOperations = ["add", "subtract", "multiply"];

    if (!allowedOperations.includes(operation)) {
        throw new Error("Invalid operation.");
    }

    const pythonCode = `
import numpy as np

a = np.array(${JSON.stringify(arrayA)})
b = np.array(${JSON.stringify(arrayB)})

if "${operation}" == "add":
    result = a + b

elif "${operation}" == "subtract":
    result = a - b

else:
    result = a * b

{
    "array_a": a.tolist(),
    "array_b": b.tolist(),
    "result": result.tolist(),
    "operation": "${operation}"
}
`;

    const output = await pyodide.runPythonAsync(pythonCode);

    return {
        array_a: output.get("array_a").toJs(),
        array_b: output.get("array_b").toJs(),
        result: output.get("result").toJs(),
        operation: output.get("operation")
    };
}


// Initialize engine
initializeNumPy();
