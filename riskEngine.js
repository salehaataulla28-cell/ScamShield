/* ==========================================
        ScamShield Risk Engine
========================================== */

/*
    This file contains the main logic
    for detecting scam messages.
*/
// ==========================================
// Scam Categories & Keywords
// ==========================================

const scamDatabase = [

    {

        category: "Fake Job Scam",

        keywords: [

            "job offer",
            "registration fee",
            "joining fee",
            "processing fee",
            "urgent hiring",
            "immediate joining",
            "salary",
            "work from home",
            "earn money"

        ],

        weight: 15

    },

    {

        category: "Internship Scam",

        keywords: [

            "internship",
            "certificate",
            "training fee",
            "project fee",
            "placement guarantee"

        ],

        weight: 12

    },

    {

        category: "OTP Scam",

        keywords: [

            "otp",
            "share otp",
            "verification code",
            "cvv",
            "verify account"

        ],

        weight: 20

    },

    {

        category: "UPI Scam",

        keywords: [

            "upi",
            "qr code",
            "scan code",
            "pay now",
            "payment request"

        ],

        weight: 18

    },

    {

        category: "Lottery Scam",

        keywords: [

            "lottery",
            "winner",
            "claim prize",
            "jackpot",
            "congratulations"

        ],

        weight: 15

    },

    {

        category: "Phishing",

        keywords: [

            "click here",
            "login",
            "update account",
            "password",
            "bank account"

        ],

        weight: 18

    }

];
// ==========================================
// Analyze Risk Function
// ==========================================

function analyzeRisk(message) {

    const text = message.toLowerCase();

    let riskScore = 0;

    let matchedKeywords = [];

    let detectedCategory = "Safe Message";

    let highestWeight = 0;

    scamDatabase.forEach(item => {

        let categoryMatched = false;

        item.keywords.forEach(keyword => {

            if (text.includes(keyword.toLowerCase())) {

                riskScore += item.weight;

                matchedKeywords.push(keyword);

                categoryMatched = true;

            }

        });

        if (categoryMatched && item.weight > highestWeight) {

            highestWeight = item.weight;

            detectedCategory = item.category;

        }

    });

    // =============================
    // Extra Scam Rules
    // =============================

    if (text.includes("₹") || text.includes("$")) {

        riskScore += 10;

    }

    if (text.includes("http://") || text.includes("https://")) {

        riskScore += 10;

    }

    if ((text.match(/!/g) || []).length >= 3) {

        riskScore += 8;

    }

    const upiPattern = /\b[\w.-]+@(upi|paytm|ybl|oksbi|okaxis)\b/i;

    if (upiPattern.test(message)) {

        riskScore += 20;

        matchedKeywords.push("UPI ID");

    }

    const phonePattern = /\b\d{10}\b/;

    if (phonePattern.test(message)) {

        riskScore += 10;

        matchedKeywords.push("Phone Number");

    }

    // Maximum Risk = 100

    if (riskScore > 100) {

        riskScore = 100;

    }

    // =============================
    // Risk Level
    // =============================

    let riskLevel = "";

    if (riskScore >= 70) {

        riskLevel = "High Risk";

    }

    else if (riskScore >= 40) {

        riskLevel = "Medium Risk";

    }

    else if (riskScore > 0) {

        riskLevel = "Low Risk";

    }

    else {

        riskLevel = "Safe";

    }

    return {

        score: riskScore,

        level: riskLevel,

        category: detectedCategory,

        matchedKeywords: matchedKeywords

    };

}
// ==========================================
// Get Safety Tips
// ==========================================

function getSafetyTips(riskLevel) {

    if (riskLevel === "High Risk") {

        return [
            "Do not reply to this message.",
            "Never share OTP, PIN or passwords.",
            "Avoid making any payment.",
            "Verify the sender from official sources.",
            "Report the message if it looks fraudulent."
        ];

    }

    if (riskLevel === "Medium Risk") {

        return [
            "Verify the information before taking action.",
            "Do not click unknown links.",
            "Check the sender carefully."
        ];

    }

    if (riskLevel === "Low Risk") {

        return [
            "Stay alert.",
            "Do not share personal information unnecessarily."
        ];

    }

    return [

        "No major scam indicators detected.",
        "Always stay cautious while using the internet."

    ];

}

// ==========================================
// Get Risk Color
// ==========================================

function getRiskColor(riskLevel) {

    switch (riskLevel) {

        case "High Risk":
            return "#dc2626";

        case "Medium Risk":
            return "#f59e0b";

        case "Low Risk":
            return "#2563eb";

        default:
            return "#16a34a";

    }

}

// ==========================================
// Make Functions Available Globally
// ==========================================

window.analyzeRisk = analyzeRisk;
window.getSafetyTips = getSafetyTips;
window.getRiskColor = getRiskColor;