/* ==========================================
            ScamShield Analyzer
========================================== */

/*
    Connects Analyzer Page with Risk Engine
*/

// ==========================================
// Select HTML Elements
// ==========================================

const analyzeBtn = document.getElementById("analyzeBtn");
const sampleBtn = document.getElementById("sampleBtn");
const downloadBtn = document.getElementById("downloadBtn");

const userInput = document.getElementById("userInput");

const riskPercentage = document.getElementById("riskPercentage");
const riskLevel = document.getElementById("riskLevel");
const progressFill = document.getElementById("progressFill");
const reasonList = document.getElementById("reasonList");
// ==========================================
// Analyze Button
// ==========================================

analyzeBtn.addEventListener("click", function () {

    const message = userInput.value.trim();

    if (message === "") {

        alert("Please enter a message.");

        return;

    }

    const result = analyzeRisk(message);

    displayResult(result);

    saveAnalysis(message, result);

});
// ==========================================
// Display Result
// ==========================================

function displayResult(result) {

    riskPercentage.textContent = result.score + "%";

    riskLevel.textContent = result.level;

    progressFill.style.width = result.score + "%";

    reasonList.innerHTML = "";

    const category = document.createElement("li");

    category.innerHTML = "<strong>Category:</strong> " + result.category;

    reasonList.appendChild(category);

    result.reasons.forEach(function (reason) {

        const li = document.createElement("li");

        li.textContent = reason;

        reasonList.appendChild(li);

    });

}
// ==========================================
// Sample Message Button
// ==========================================

sampleBtn.addEventListener("click", function () {

    userInput.value = `Congratulations!

You have been selected for a Work From Home Job.

Pay ₹499 registration fee immediately.

Click here to confirm your seat.

Offer expires today.

Contact: 9876543210`;

});
// ==========================================
// Save Analysis to Local Storage
// ==========================================

function saveAnalysis(message, result) {

    const history = JSON.parse(localStorage.getItem("scamHistory")) || [];

    const analysis = {

        message: message,

        score: result.score,

        level: result.level,

        category: result.category,

        reasons: result.reasons,

        date: new Date().toLocaleString()

    };

    history.unshift(analysis);

    if (history.length > 20) {

        history.pop();

    }

    localStorage.setItem("scamHistory", JSON.stringify(history));

}
// ==========================================
// Download PDF Report
// ==========================================

downloadBtn.addEventListener("click", function () {

    if (riskPercentage.textContent === "0%") {

        alert("Please analyze a message first.");

        return;

    }

    const { jsPDF } = window.jspdf;

    const doc = new jsPDF();

    doc.setFontSize(20);
    doc.text("ScamShield Analysis Report", 20, 20);

    doc.setFontSize(13);

    doc.text("Risk Score : " + riskPercentage.textContent, 20, 40);
    doc.text("Risk Level : " + riskLevel.textContent, 20, 50);

    doc.text("Detected Indicators:", 20, 70);

    let y = 85;

    document.querySelectorAll("#reasonList li").forEach(function(item){

        doc.text("- " + item.innerText, 20, y);

        y += 10;

    });

    doc.save("ScamShield_Report.pdf");

});
// ==========================================
// Ctrl + Enter Shortcut
// ==========================================

userInput.addEventListener("keydown", function(event){

    if(event.ctrlKey && event.key === "Enter"){

        analyzeBtn.click();

    }

});
// ==========================================
// Reset Result
// ==========================================

userInput.addEventListener("input", function(){

    riskPercentage.textContent = "0%";

    riskLevel.textContent = "Waiting for Analysis...";

    progressFill.style.width = "0%";

    progressFill.style.background = "#2563eb";

    reasonList.innerHTML = "<li>No analysis yet.</li>";

});

console.log("✅ ScamShield Analyzer Loaded");