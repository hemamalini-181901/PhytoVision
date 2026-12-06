
// ============================================
// PHY TOVISION - AI PLANT DISEASE DETECTION
// Teachable Machine Integration
// ============================================

// 1. YOUR TRAINED MODEL
const MODEL_URL =
    "https://teachablemachine.withgoogle.com/models/fOJPg6ciN/";

const MODEL_PATH = MODEL_URL + "model.json";
const METADATA_PATH = MODEL_URL + "metadata.json";

// 2. HTML ELEMENTS
const imageInput = document.getElementById("imageInput");
const uploadArea = document.getElementById("uploadArea");
const uploadContent = document.getElementById("uploadContent");
const previewImage = document.getElementById("previewImage");
const analyzeBtn = document.getElementById("analyzeBtn");
const resetBtn = document.getElementById("resetBtn");

const emptyState = document.getElementById("emptyState");
const loadingState = document.getElementById("loadingState");
const resultState = document.getElementById("resultState");
const errorState = document.getElementById("errorState");

const diseaseName = document.getElementById("diseaseName");
const confidenceValue = document.getElementById("confidenceValue");
const confidenceBar = document.getElementById("confidenceBar");
const diseaseDescription = document.getElementById("diseaseDescription");
const healthTag = document.getElementById("healthTag");
const predictionList = document.getElementById("predictionList");

const treatmentSection = document.getElementById("treatmentSection");

const remedyList = document.getElementById("remedyList");
const precautionList = document.getElementById("precautionList");
const pesticideList = document.getElementById("pesticideList");

// 3. MODEL VARIABLES
let model = null;
let selectedImage = null;
let imageObjectURL = null;

// 4. DISEASE INFORMATION DATABASE
const diseaseDatabase = {

    healthy: {
        name: "Tomato - Healthy",
        status: "HEALTHY PLANT",
        description:
            "Your tomato leaf has been classified as healthy by the AI model. Continue regular plant care and monitoring.",

        remedies: [
            "No disease treatment is required.",
            "Maintain balanced watering and nutrient management.",
            "Remove damaged or dead leaves when necessary.",
            "Continue regular plant health inspections."
        ],

        precautions: [
            "Maintain adequate sunlight and air circulation.",
            "Avoid excessive watering.",
            "Keep the growing area free from weeds and plant debris.",
            "Inspect leaves regularly for early signs of infection."
        ],

        pesticides: [
            "No pesticide is recommended for a healthy plant.",
            "Avoid unnecessary chemical applications.",
            "Use preventive products only when justified by local agricultural advice."
        ]
    },

    early: {
        name: "Tomato - Early Blight",
        status: "DISEASE DETECTED",

        description:
            "Early blight is a fungal disease commonly associated with brown spots, often showing concentric rings and yellowing on older tomato leaves.",

        remedies: [
            "Remove heavily infected leaves and dispose of them away from the growing area.",
            "Improve airflow by spacing plants properly.",
            "Apply organic mulch to reduce soil splash onto leaves.",
            "For confirmed severe infection, seek advice about a fungicide registered for tomato early blight."
        ],

        precautions: [
            "Avoid overhead irrigation and keep leaves dry.",
            "Rotate tomato crops with unrelated crops.",
            "Remove infected plant debris after harvest.",
            "Use healthy planting material and maintain proper spacing."
        ],

        pesticides: [
            "Ask a local agricultural expert about a registered tomato early-blight fungicide.",
            "Copper or other approved fungicide products may be options depending on local registration and disease conditions.",
            "Always follow the product label, protective equipment requirements and pre-harvest interval."
        ]
    },

    late: {
        name: "Tomato - Late Blight",
        status: "DISEASE DETECTED",

        description:
            "Late blight is a serious disease that can spread rapidly in cool, humid and wet conditions. It may cause dark, water-soaked leaf patches and rapid plant damage.",

        remedies: [
            "Remove severely infected plant material promptly.",
            "Keep infected debris away from healthy plants.",
            "Seek prompt confirmation from an agricultural specialist.",
            "Use a locally registered late-blight management product only when recommended."
        ],

        precautions: [
            "Avoid prolonged leaf wetness.",
            "Maintain good spacing and ventilation.",
            "Monitor plants frequently during humid and rainy weather.",
            "Avoid moving contaminated plant material between growing areas."
        ],

        pesticides: [
            "Consult an agricultural extension officer about a registered late-blight fungicide.",
            "Use only products specifically labelled for tomato late blight.",
            "Follow the label's dosage, application interval and harvest safety instructions."
        ]
    },

    leafmold: {
        name: "Tomato - Leaf Mold",
        status: "DISEASE DETECTED",

        description:
            "Tomato leaf mold is a fungal disease favoured by high humidity and poor ventilation. Yellow patches and olive-green or greyish growth may appear on leaf surfaces.",

        remedies: [
            "Remove badly infected leaves carefully.",
            "Improve ventilation around the tomato plants.",
            "Reduce excessive humidity in protected growing spaces.",
            "Seek advice on a registered fungicide if the disease persists."
        ],

        precautions: [
            "Avoid watering foliage.",
            "Maintain proper spacing between plants.",
            "Control greenhouse or polyhouse humidity where applicable.",
            "Clean tools after working with infected plants."
        ],

        pesticides: [
            "Ask for a fungicide specifically registered for tomato leaf mold.",
            "Use biological or conventional disease-management products only when suitable and locally approved.",
            "Follow label instructions and pre-harvest intervals."
        ]
    },

    bacterial: {
        name: "Tomato - Bacterial Spot",
        status: "DISEASE DETECTED",

        description:
            "Bacterial spot is a tomato disease that can cause small dark leaf spots, sometimes with yellow halos. It may spread through contaminated seed, splashing water and handling wet plants.",

        remedies: [
            "Remove severely affected plant material.",
            "Avoid handling plants when foliage is wet.",
            "Use clean tools and avoid spreading contaminated debris.",
            "Consult an agricultural specialist for confirmation and management advice."
        ],

        precautions: [
            "Use certified disease-free seeds and healthy seedlings.",
            "Avoid overhead watering.",
            "Rotate crops and remove infected crop debris.",
            "Disinfect tools and maintain field hygiene."
        ],

        pesticides: [
            "Some locally registered copper-based bactericides may help manage bacterial spot, but effectiveness can vary.",
            "Check local agricultural recommendations before selecting a product.",
            "Do not assume a fungicide will cure a bacterial infection.",
            "Follow all product label and harvest safety requirements."
        ]
    }
};

// 5. NORMALIZE MODEL CLASS NAMES
function normalizeLabel(label) {
    return label
        .toLowerCase()
        .replace(/tomato/g, "")
        .replace(/[_-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();
}

// 6. IDENTIFY THE DISEASE
function identifyDisease(label) {

    const normalized = normalizeLabel(label);

    if (normalized.includes("healthy")) {
        return "healthy";
    }

    if (
        normalized.includes("bacterial") &&
        normalized.includes("spot")
    ) {
        return "bacterial";
    }

    if (
        normalized.includes("late") &&
        normalized.includes("blight")
    ) {
        return "late";
    }

    if (
        normalized.includes("early") &&
        normalized.includes("blight")
    ) {
        return "early";
    }

    if (
        normalized.includes("leaf") &&
        normalized.includes("mold")
    ) {
        return "leafmold";
    }

    return null;
}

// 7. LOAD THE AI MODEL
async function loadModel() {

    if (model) return;

    if (typeof tmImage === "undefined") {
        throw new Error(
            "AI library could not load. Check your internet connection and reload the page."
        );
    }

    model = await tmImage.load(MODEL_PATH, METADATA_PATH);

    console.log("PhytoVision AI Model Loaded Successfully!");
    console.log("Model classes:", model.getClassLabels());
}

// 8. IMAGE UPLOAD
imageInput.addEventListener("change", function (event) {

    const file = event.target.files[0];

    handleImage(file);
});

function handleImage(file) {

    if (!file) return;

    if (!file.type.startsWith("image/")) {
        showError("Please select a valid image file.");
        return;
    }

    if (file.size > 10 * 1024 * 1024) {
        showError("Image is too large. Please select an image below 10 MB.");
        return;
    }

    if (imageObjectURL) {
        URL.revokeObjectURL(imageObjectURL);
    }

    selectedImage = file;
    imageObjectURL = URL.createObjectURL(file);

    previewImage.onload = function () {

        uploadContent.style.display = "none";
        previewImage.style.display = "block";

        analyzeBtn.disabled = false;

        hideError();

        resultState.classList.add("hidden");
        loadingState.classList.add("hidden");
        emptyState.classList.remove("hidden");

        treatmentSection.classList.add("hidden");
    };

    previewImage.onerror = function () {
        showError("Unable to preview this image. Try another image.");
    };

    previewImage.src = imageObjectURL;
}

// 9. DRAG AND DROP
uploadArea.addEventListener("dragover", function (event) {
    event.preventDefault();
    uploadArea.classList.add("dragging");
});

uploadArea.addEventListener("dragleave", function () {
    uploadArea.classList.remove("dragging");
});

uploadArea.addEventListener("drop", function (event) {

    event.preventDefault();

    uploadArea.classList.remove("dragging");

    const file = event.dataTransfer.files[0];

    if (file) {
        imageInput.value = "";
        handleImage(file);
    }
});

// 10. ANALYZE PLANT
analyzeBtn.addEventListener("click", async function () {

    if (!selectedImage) {
        showError("Please upload a leaf image first.");
        return;
    }

    try {

        analyzeBtn.disabled = true;

        emptyState.classList.add("hidden");
        resultState.classList.add("hidden");
        errorState.classList.add("hidden");

        loadingState.classList.remove("hidden");
        treatmentSection.classList.add("hidden");

        await loadModel();

        const predictions = await model.predict(previewImage);

        predictions.sort((a, b) => b.probability - a.probability);

        displayResults(predictions);

    } catch (error) {

        console.error("Prediction error:", error);

        showError(
            error.message || "Something went wrong while analyzing the image."
        );

    } finally {

        loadingState.classList.add("hidden");
        analyzeBtn.disabled = !selectedImage;

    }
});

// 11. DISPLAY PREDICTIONS
function displayResults(predictions) {

    const bestPrediction = predictions[0];

    const confidence = bestPrediction.probability * 100;

    const diseaseKey = identifyDisease(bestPrediction.className);

    // Confidence below 60% should not trigger treatment advice.
    if (confidence < 60 || !diseaseKey) {

        diseaseName.textContent = "Uncertain Diagnosis";

        confidenceValue.textContent = confidence.toFixed(1) + "%";

        confidenceBar.style.width = confidence + "%";

        healthTag.textContent = "PLEASE VERIFY";

        diseaseDescription.textContent =
            "The AI model could not make a sufficiently confident diagnosis. Try a clearer image showing the full leaf, and consult an agricultural expert before applying treatment.";

        predictionList.innerHTML = "";

        displayTopPredictions(predictions);

        resultState.classList.remove("hidden");

        treatmentSection.classList.add("hidden");

        return;
    }

    const info = diseaseDatabase[diseaseKey];

    diseaseName.textContent = info.name;

    confidenceValue.textContent = confidence.toFixed(1) + "%";

    confidenceBar.style.width = confidence + "%";

    healthTag.textContent = info.status;

    diseaseDescription.textContent = info.description;

    displayTopPredictions(predictions);

    fillList(remedyList, info.remedies);
    fillList(precautionList, info.precautions);
    fillList(pesticideList, info.pesticides);

    resultState.classList.remove("hidden");

    treatmentSection.classList.remove("hidden");

    treatmentSection.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });

}

// 12. DISPLAY TOP PREDICTIONS
function displayTopPredictions(predictions) {

    predictionList.innerHTML = "";

    predictions.slice(0, 3).forEach(function (prediction) {

        const percentage = (prediction.probability * 100).toFixed(1);

        const row = document.createElement("div");
        row.className = "prediction-row";

        const name = document.createElement("span");
        name.className = "prediction-name";
        name.textContent = prediction.className;

        const track = document.createElement("div");
        track.className = "prediction-track";

        const fill = document.createElement("div");
        fill.className = "prediction-fill";
        fill.style.width = percentage + "%";

        track.appendChild(fill);

        const value = document.createElement("span");
        value.className = "prediction-percent";
        value.textContent = percentage + "%";

        row.append(name, track, value);

        predictionList.appendChild(row);

    });
}

// 13. FILL TREATMENT LISTS
function fillList(element, items) {

    element.innerHTML = "";

    items.forEach(function (item) {

        const li = document.createElement("li");

        li.textContent = item;

        element.appendChild(li);

    });
}

// 14. ERROR HANDLING
function showError(message) {

    errorState.classList.remove("hidden");

    document.getElementById("errorMessage").textContent = message;

}

function hideError() {

    errorState.classList.add("hidden");

}

// 15. RESET
resetBtn.addEventListener("click", function () {

    selectedImage = null;

    imageInput.value = "";

    if (imageObjectURL) {
        URL.revokeObjectURL(imageObjectURL);
        imageObjectURL = null;
    }

    previewImage.src = "";
    previewImage.style.display = "none";

    uploadContent.style.display = "block";

    analyzeBtn.disabled = true;

    resultState.classList.add("hidden");
    loadingState.classList.add("hidden");
    treatmentSection.classList.add("hidden");
    errorState.classList.add("hidden");

    emptyState.classList.remove("hidden");

    document.getElementById("detect").scrollIntoView({
        behavior: "smooth"
    });

});

console.log("🌱 PhytoVision Application Initialized");
