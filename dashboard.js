/* ==========================================
            ScamShield Dashboard
========================================== */

/*
    Loads saved analysis history
    from Local Storage.
*/

// ==========================================
// HTML Elements
// ==========================================

const historyContainer = document.getElementById("historyContainer");

const totalAnalysis = document.getElementById("totalAnalysis");

const safeCount = document.getElementById("safeCount");

const mediumCount = document.getElementById("mediumCount");

const highCount = document.getElementById("highCount");

// ==========================================
// Load Dashboard
// ==========================================

window.addEventListener("load", loadDashboard);