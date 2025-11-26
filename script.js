// ------------------------------
// Letter Recognition Frontend
// ------------------------------

// Get all HTML elements
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");
const textInput = document.getElementById("textInput");
const uploadInput = document.getElementById("uploadInput");
const recognizeBtn = document.getElementById("recognizeBtn");
const resultText = document.getElementById("result");

// ------------------------------
// INITIAL CANVAS SETUP
// ------------------------------
function initCanvas() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
}
initCanvas();

// ------------------------------
// DRAWING WITH MOUSE
// ------------------------------
let drawing = false;

canvas.addEventListener("mousedown", () => drawing = true);
canvas.addEventListener("mouseup", () => drawing = false);
canvas.addEventListener("mousemove", draw);

function draw(event) {
    if (!drawing) return;
    ctx.fillStyle = "white";
    ctx.beginPath();
    ctx.arc(event.offsetX, event.offsetY, 8, 0, Math.PI * 2);
    ctx.fill();
}

// ------------------------------
// TYPING A LETTER → SHOW ON CANVAS
// ------------------------------
textInput.addEventListener("input", () => {
    const letter = textInput.value; // Keep lowercase or uppercase as typed

    // Clear and redraw black background
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    if (letter) {
        ctx.fillStyle = "white";
        ctx.font = "200px Arial";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(letter, canvas.width / 2, canvas.height / 2);
    }
});

// ------------------------------
// UPLOAD IMAGE → DISPLAY ON CANVAS
// ------------------------------
uploadInput.addEventListener("change", (event) => {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = function (e) {
        const img = new Image();
        img.onload = function () {
            // Clear canvas
            ctx.fillStyle = "black";
            ctx.fillRect(0, 0, canvas.width, canvas.height);

            // Draw uploaded image scaled to fit
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
});

// ------------------------------
// RECOGNIZE LETTER → SEND TO BACKEND
// ------------------------------
recognizeBtn.addEventListener("click", async () => {
    resultText.textContent = "⏳ Recognizing...";

    // Convert canvas to blob (image file)
    canvas.toBlob(async function (blob) {
        const formData = new FormData();
        formData.append("image", blob, "canvas.png");

        try {
            const response = await fetch("http://127.0.0.1:5000/predict", {
                method: "POST",
                body: formData
            });

            if (!response.ok) throw new Error("Server error");

            const data = await response.json();

            if (data.prediction) {
                resultText.textContent = " Predicted letter: " + data.prediction;
            } else if (data.error) {
                resultText.textContent = " Error: " + data.error;
            } else {
                resultText.textContent = " Unexpected response from server.";
            }

        } catch (error) {
            console.error("Error:", error);
            resultText.textContent = " Unable to connect to backend.";
        }
    });
});

// ------------------------------
// OPTIONAL: CLEAR CANVAS FUNCTION
// ------------------------------
function clearCanvas() {
    ctx.fillStyle = "black";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    textInput.value = "";
}
