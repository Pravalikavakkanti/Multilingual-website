// ============================================================
// KEYBOARD POSTURE STUDY - MAIN JAVASCRIPT
// ============================================================


// ============================================================
// LANGUAGE SELECTOR
// ============================================================

const languageSelector = document.getElementById("language");


// ============================================================
// PREVENT DUPLICATE SUBMISSIONS
// ============================================================

if (localStorage.getItem("studyCompleted") === "true") {
    window.location.href = "thankyou.html";
}


// ============================================================
// TRANSLATIONS
// ============================================================

const translations = {

    // ========================================================
    // ENGLISH
    // ========================================================

    en: {

        title: "Keyboard Posture Study",

        welcome: "Welcome to the Keyboard Posture Study",

        heroTitle:
            "Keyboard Posture Study",

        heroSubtitle:
            "Explore your typing experience across different keyboard positions.",

        heroReference:
            "(Based on concepts discussed in Chapter 15 of Anthropology-Based Computing by John N. A. Brown, 2016)",

        intro:
            "This website allows you to explore your typing experience using different keyboard positions.",

        intro2:
            "In this study, you will try three different keyboard positions: flat, positive incline, and negative incline. After completing the typing task for each position, you will be asked to rate your experience.",

        howWorks:
            "How the Study Works",

        step1:
            "Read the guidelines for the keyboard position.",

        step2:
            "Set your keyboard to the required position.",

        step3:
            "Complete the typing task.",

        step4:
            "Rate your typing experience using the Likert scale.",

        step5:
            "Repeat the process for all three keyboard positions.",

        start:
            "Start Study",


        // FLAT

        flat:
            "Flat Keyboard Position",

        flatDescription:
            "Place your keyboard flat on the desk surface.",


        // POSITIVE INCLINE

        incline:
            "Positive Incline",

        inclineDescription:
            "Place the back of the keyboard higher than the front.",


        // NEGATIVE INCLINE

        decline:
            "Negative Incline",

        declineDescription:
            "Place the front of the keyboard higher than the back.",


        // GUIDELINES

        guidelines:
            "Guidelines",

        guideline1:
            "Place the keyboard flat on the desk.",

        guideline2:
            "Position yourself comfortably at the desk.",

        guideline3:
            "Keep your hands in a comfortable typing position.",

        guideline4:
            "Complete the typing task at your normal pace.",


        // TYPING

        typingTask:
            "Typing Task",

        typingInstruction:
            "Type the following text in the box below:",

        placeholder:
            "Type the text here...",


        // LIKERT

        flatExperience:
            "Your Experience — Flat Position",

        inclineExperience:
            "Your Experience — Positive Incline",

        declineExperience:
            "Your Experience — Negative Incline",


        flatQuestion:
            "How easy or difficult was your typing experience with the keyboard in the flat position?",

        inclineQuestion:
            "How easy or difficult was your typing experience with the keyboard in the positive incline position?",

        declineQuestion:
            "How easy or difficult was your typing experience with the keyboard in the negative incline position?",


        extremelyDifficult:
            "Extremely Difficult",

        difficult:
            "Difficult",

        neutral:
            "Neutral",

        easy:
            "Easy",

        extremelyEasy:
            "Extremely Easy",


        // SUBMIT

        completeStudy:
            "Complete the Study",

        completeText:
            "Once you have completed all three keyboard positions and rated your experience, submit your responses.",

        submit:
            "Submit Responses",

        submitting:
            "Submitting...",

        incomplete:
            "Please complete every typing task and every Likert scale before submitting.",

        submissionFailed:
            "Submission failed. Please check your internet connection."

    },


    // ========================================================
    // HINDI
    // ========================================================

    hi: {

        title:
            "कीबोर्ड मुद्रा अध्ययन",

        welcome:
            "कीबोर्ड मुद्रा अध्ययन में आपका स्वागत है",

        heroTitle:
            "कीबोर्ड मुद्रा अध्ययन",

        heroSubtitle:
            "विभिन्न कीबोर्ड स्थितियों में अपने टाइपिंग अनुभव का अन्वेषण करें।",

        heroReference:
            "(John N. A. Brown की 2016 की पुस्तक Anthropology-Based Computing के अध्याय 15 में चर्चा की गई अवधारणाओं पर आधारित)",

        intro:
            "यह वेबसाइट आपको विभिन्न कीबोर्ड स्थितियों में टाइपिंग के अपने अनुभव को समझने में सहायता करती है।",

        intro2:
            "इस अध्ययन में, आप तीन अलग-अलग कीबोर्ड स्थितियों को आजमाएंगे: समतल, सकारात्मक झुकाव और नकारात्मक झुकाव। प्रत्येक स्थिति के लिए टाइपिंग कार्य पूरा करने के बाद, आपसे अपने अनुभव का मूल्यांकन करने के लिए कहा जाएगा।",

        howWorks:
            "अध्ययन कैसे काम करता है",

        step1:
            "कीबोर्ड की स्थिति के लिए दिए गए दिशानिर्देश पढ़ें।",

        step2:
            "अपने कीबोर्ड को निर्धारित स्थिति में रखें।",

        step3:
            "टाइपिंग कार्य पूरा करें।",

        step4:
            "लिकर्ट स्केल का उपयोग करके अपने टाइपिंग अनुभव का मूल्यांकन करें।",

        step5:
            "तीनों कीबोर्ड स्थितियों के लिए यही प्रक्रिया दोहराएं।",

        start:
            "अध्ययन शुरू करें",


        // FLAT

        flat:
            "समतल कीबोर्ड स्थिति",

        flatDescription:
            "कीबोर्ड को मेज की सतह पर समतल रखें।",


        // POSITIVE INCLINE

        incline:
            "सकारात्मक झुकाव",

        inclineDescription:
            "कीबोर्ड के पिछले हिस्से को सामने वाले हिस्से से ऊंचा रखें।",


        // NEGATIVE INCLINE

        decline:
            "नकारात्मक झुकाव",

        declineDescription:
            "कीबोर्ड के सामने वाले हिस्से को पिछले हिस्से से ऊंचा रखें।",


        // GUIDELINES

        guidelines:
            "दिशानिर्देश",

        guideline1:
            "कीबोर्ड को मेज पर समतल रखें।",

        guideline2:
            "मेज पर आरामदायक स्थिति में बैठें।",

        guideline3:
            "अपने हाथों को आरामदायक टाइपिंग स्थिति में रखें।",

        guideline4:
            "टाइपिंग कार्य अपनी सामान्य गति से पूरा करें।",


        // TYPING

        typingTask:
            "टाइपिंग कार्य",

        typingInstruction:
            "नीचे दिए गए बॉक्स में निम्नलिखित पाठ टाइप करें:",

        placeholder:
            "यहां पाठ टाइप करें...",


        // LIKERT

        flatExperience:
            "आपका अनुभव — समतल स्थिति",

        inclineExperience:
            "आपका अनुभव — सकारात्मक झुकाव",

        declineExperience:
            "आपका अनुभव — नकारात्मक झुकाव",


        flatQuestion:
            "समतल स्थिति में कीबोर्ड का उपयोग करते समय आपका टाइपिंग अनुभव कितना आसान या कठिन था?",

        inclineQuestion:
            "सकारात्मक झुकाव वाली स्थिति में कीबोर्ड का उपयोग करते समय आपका टाइपिंग अनुभव कितना आसान या कठिन था?",

        declineQuestion:
            "नकारात्मक झुकाव वाली स्थिति में कीबोर्ड का उपयोग करते समय आपका टाइपिंग अनुभव कितना आसान या कठिन था?",


        extremelyDifficult:
            "अत्यंत कठिन",

        difficult:
            "कठिन",

        neutral:
            "तटस्थ",

        easy:
            "आसान",


        extremelyEasy:
            "अत्यंत आसान",


        // SUBMIT

        completeStudy:
            "अध्ययन पूरा करें",

        completeText:
            "जब आप तीनों कीबोर्ड स्थितियों को पूरा कर लें और अपने अनुभव का मूल्यांकन कर लें, तो अपनी प्रतिक्रियाएं जमा करें।",

        submit:
            "प्रतिक्रियाएं जमा करें",

        submitting:
            "जमा किया जा रहा है...",

        incomplete:
            "सबमिट करने से पहले सभी टाइपिंग कार्य और सभी लिकर्ट स्केल पूरे करें।",

        submissionFailed:
            "सबमिशन विफल हुआ। कृपया अपना इंटरनेट कनेक्शन जांचें।"

    },


    // ========================================================
    // TELUGU
    // ========================================================

    te: {

        title:
            "కీబోర్డ్ భంగిమ అధ్యయనం",

        welcome:
            "కీబోర్డ్ భంగిమ అధ్యయనానికి స్వాగతం",

        heroTitle:
            "కీబోర్డ్ భంగిమ అధ్యయనం",

        heroSubtitle:
            "వివిధ కీబోర్డ్ స్థానాల్లో మీ టైపింగ్ అనుభవాన్ని అన్వేషించండి.",

        heroReference:
            "(John N. A. Brown రాసిన 2016 పుస్తకం Anthropology-Based Computing లోని అధ్యాయం 15లో చర్చించిన భావనల ఆధారంగా)",

        intro:
            "ఈ వెబ్‌సైట్ వివిధ కీబోర్డ్ స్థానాల్లో టైప్ చేయడం ద్వారా మీ టైపింగ్ అనుభవాన్ని తెలుసుకోవడానికి మిమ్మల్ని అనుమతిస్తుంది.",

        intro2:
            "ఈ అధ్యయనంలో, మీరు మూడు వేర్వేరు కీబోర్డ్ స్థానాలను ప్రయత్నిస్తారు: సమతల, సానుకూల వంపు మరియు ప్రతికూల వంపు. ప్రతి స్థానానికి టైపింగ్ పనిని పూర్తి చేసిన తర్వాత, మీ అనుభవాన్ని రేట్ చేయమని మిమ్మల్ని అడుగుతారు.",

        howWorks:
            "అధ్యయనం ఎలా పనిచేస్తుంది",

        step1:
            "కీబోర్డ్ స్థానానికి సంబంధించిన మార్గదర్శకాలను చదవండి.",

        step2:
            "మీ కీబోర్డ్‌ను సూచించిన స్థానంలో ఉంచండి.",

        step3:
            "టైపింగ్ పనిని పూర్తి చేయండి.",

        step4:
            "లైకర్ట్ స్కేల్ ఉపయోగించి మీ టైపింగ్ అనుభవాన్ని రేట్ చేయండి.",

        step5:
            "మూడు కీబోర్డ్ స్థానాల కోసం ఈ ప్రక్రియను పునరావృతం చేయండి.",

        start:
            "అధ్యయనం ప్రారంభించండి",


        // FLAT

        flat:
            "సమతల కీబోర్డ్ స్థానం",

        flatDescription:
            "కీబోర్డ్‌ను డెస్క్ ఉపరితలంపై సమతలంగా ఉంచండి.",


        // POSITIVE INCLINE

        incline:
            "సానుకూల వంపు",

        inclineDescription:
            "కీబోర్డ్ వెనుక భాగాన్ని ముందు భాగం కంటే ఎత్తుగా ఉంచండి.",


        // NEGATIVE INCLINE

        decline:
            "ప్రతికూల వంపు",

        declineDescription:
            "కీబోర్డ్ ముందు భాగాన్ని వెనుక భాగం కంటే ఎత్తుగా ఉంచండి.",


        // GUIDELINES

        guidelines:
            "మార్గదర్శకాలు",

        guideline1:
            "కీబోర్డ్‌ను డెస్క్‌పై సమతలంగా ఉంచండి.",

        guideline2:
            "డెస్క్ వద్ద సౌకర్యవంతమైన స్థితిలో కూర్చోండి.",

        guideline3:
            "మీ చేతులను సౌకర్యవంతమైన టైపింగ్ స్థితిలో ఉంచండి.",

        guideline4:
            "మీ సాధారణ వేగంతో టైపింగ్ పనిని పూర్తి చేయండి.",


        // TYPING

        typingTask:
            "టైపింగ్ పని",

        typingInstruction:
            "క్రింది వచనాన్ని కింద ఉన్న బాక్స్‌లో టైప్ చేయండి:",

        placeholder:
            "ఇక్కడ వచనాన్ని టైప్ చేయండి...",


        // LIKERT

        flatExperience:
            "మీ అనుభవం — సమతల స్థానం",

        inclineExperience:
            "మీ అనుభవం — సానుకూల వంపు",

        declineExperience:
            "మీ అనుభవం — ప్రతికూల వంపు",


        flatQuestion:
            "సమతల స్థానంలో కీబోర్డ్‌ను ఉపయోగించినప్పుడు మీ టైపింగ్ అనుభవం ఎంత సులభంగా లేదా కష్టంగా అనిపించింది?",

        inclineQuestion:
            "సానుకూల వంపు స్థానంలో కీబోర్డ్‌ను ఉపయోగించినప్పుడు మీ టైపింగ్ అనుభవం ఎంత సులభంగా లేదా కష్టంగా అనిపించింది?",

        declineQuestion:
            "ప్రతికూల వంపు స్థానంలో కీబోర్డ్‌ను ఉపయోగించినప్పుడు మీ టైపింగ్ అనుభవం ఎంత సులభంగా లేదా కష్టంగా అనిపించింది?",


        extremelyDifficult:
            "చాలా కష్టం",

        difficult:
            "కష్టం",

        neutral:
            "తటస్థం",

        easy:
            "సులభం",

        extremelyEasy:
            "అత్యంత సులభం",


        // SUBMIT

        completeStudy:
            "అధ్యయనాన్ని పూర్తి చేయండి",

        completeText:
            "మీరు మూడు కీబోర్డ్ స్థానాలను పూర్తి చేసి, మీ అనుభవాన్ని రేట్ చేసిన తర్వాత, మీ ప్రతిస్పందనలను సమర్పించండి.",

        submit:
            "ప్రతిస్పందనలను సమర్పించండి",

        submitting:
            "సమర్పిస్తోంది...",

        incomplete:
            "సమర్పించే ముందు అన్ని టైపింగ్ పనులు మరియు అన్ని లైకర్ట్ స్కేల్‌లను పూర్తి చేయండి.",

        submissionFailed:
            "సమర్పించడం విఫలమైంది. దయచేసి మీ ఇంటర్నెట్ కనెక్షన్‌ను తనిఖీ చేయండి."

    }

};


// ============================================================
// CHANGE LANGUAGE
// ============================================================

function changeLanguage(language) {

    const t = translations[language];

    if (!t) return;


    // ========================================================
    // PAGE TITLE
    // ========================================================

    document.title = t.title;


    // ========================================================
    // HERO SECTION
    // ========================================================

    const heroTitle =
        document.querySelector(".hero-overlay h1");

    if (heroTitle) {
        heroTitle.textContent = t.heroTitle;
    }


    const heroSubtitle =
        document.querySelector(".hero-overlay p:not(.hero-reference)");

    if (heroSubtitle) {
        heroSubtitle.textContent = t.heroSubtitle;
    }


    const heroReference =
        document.querySelector(".hero-reference");

    if (heroReference) {
        heroReference.textContent = t.heroReference;
    }


    // ========================================================
    // INTRODUCTION
    // ========================================================

    const mainHeading =
        document.querySelector(".intro-section h1");

    if (mainHeading) {
        mainHeading.textContent = t.welcome;
    }


    const introParagraphs =
        document.querySelectorAll(".intro-section .intro-text p");

    if (introParagraphs.length >= 2) {

        introParagraphs[0].textContent = t.intro;

        introParagraphs[1].textContent = t.intro2;

    }


    // ========================================================
    // HOW STUDY WORKS
    // ========================================================

    const instructionHeading =
        document.querySelector(".instruction-box h2");

    if (instructionHeading) {
        instructionHeading.textContent = t.howWorks;
    }


    const steps =
        document.querySelectorAll(".instruction-box li");

    if (steps.length >= 5) {

        steps[0].textContent = t.step1;

        steps[1].textContent = t.step2;

        steps[2].textContent = t.step3;

        steps[3].textContent = t.step4;

        steps[4].textContent = t.step5;

    }


    // ========================================================
    // START BUTTON
    // ========================================================

    const startButton =
        document.querySelector(".intro-section .primary-button");

    if (startButton) {
        startButton.textContent = t.start;
    }


    // ========================================================
    // POSTURE SECTIONS
    // ========================================================

    const postureSections =
        document.querySelectorAll(".posture-section");


    if (postureSections.length >= 3) {

        // FLAT

        postureSections[0]
            .querySelector("h2")
            .textContent = t.flat;

        postureSections[0]
            .querySelector(".position-header p")
            .textContent = t.flatDescription;


        // POSITIVE INCLINE

        postureSections[1]
            .querySelector("h2")
            .textContent = t.incline;

        postureSections[1]
            .querySelector(".position-header p")
            .textContent = t.inclineDescription;


        // NEGATIVE INCLINE

        postureSections[2]
            .querySelector("h2")
            .textContent = t.decline;

        postureSections[2]
            .querySelector(".position-header p")
            .textContent = t.declineDescription;

    }


    // ========================================================
    // GUIDELINES
    // ========================================================

    document
        .querySelectorAll(".guidelines h3")
        .forEach(function(element) {

            element.textContent = t.guidelines;

        });


    const guidelineLists =
        document.querySelectorAll(".guidelines ul");


    guidelineLists.forEach(function(list) {

        const bullets =
            list.querySelectorAll("li");

        if (bullets.length >= 4) {

            bullets[0].textContent = t.guideline1;

            bullets[1].textContent = t.guideline2;

            bullets[2].textContent = t.guideline3;

            bullets[3].textContent = t.guideline4;

        }

    });


    // ========================================================
    // TYPING TASK
    // ========================================================

    document
        .querySelectorAll(".typing-task h3")
        .forEach(function(element) {

            element.textContent = t.typingTask;

        });


    document
        .querySelectorAll(".typing-task p")
        .forEach(function(element) {

            element.textContent = t.typingInstruction;

        });


    // ========================================================
    // TEXTAREA PLACEHOLDERS
    // ========================================================

    document
        .querySelectorAll("textarea")
        .forEach(function(element) {

            element.placeholder = t.placeholder;

        });


    // ========================================================
    // LIKERT HEADINGS
    // ========================================================

    const likertHeadings =
        document.querySelectorAll(".likert-section h3");


    if (likertHeadings.length >= 3) {

        likertHeadings[0].textContent =
            t.flatExperience;

        likertHeadings[1].textContent =
            t.inclineExperience;

        likertHeadings[2].textContent =
            t.declineExperience;

    }


    // ========================================================
    // LIKERT QUESTIONS
    // ========================================================

    const likertQuestions =
        document.querySelectorAll(".likert-section > p");


    if (likertQuestions.length >= 3) {

        likertQuestions[0].textContent =
            t.flatQuestion;

        likertQuestions[1].textContent =
            t.inclineQuestion;

        likertQuestions[2].textContent =
            t.declineQuestion;

    }


    // ========================================================
    // LIKERT SCALE OPTIONS
    // ========================================================

    const ratingTexts = [

        t.extremelyDifficult,

        t.difficult,

        t.neutral,

        t.easy,

        t.extremelyEasy

    ];


    document
        .querySelectorAll(".likert-scale")
        .forEach(function(scale) {

            const labels =
                scale.querySelectorAll("label");


            labels.forEach(function(label, index) {

                const input =
                    label.querySelector("input");


                if (!input || !ratingTexts[index]) {
                    return;
                }


                label.textContent = "";


                label.appendChild(input);


                label.appendChild(
                    document.createTextNode(
                        " " + ratingTexts[index]
                    )
                );

            });

        });


    // ========================================================
    // COMPLETE STUDY
    // ========================================================

    const submitHeading =
        document.querySelector(".submit-section h2");

    if (submitHeading) {
        submitHeading.textContent = t.completeStudy;
    }


    const submitText =
        document.querySelector(".submit-section p");

    if (submitText) {
        submitText.textContent = t.completeText;
    }


    if (submitButton && !submitButton.disabled) {

        submitButton.textContent = t.submit;

    }

}


// ============================================================
// LANGUAGE SELECTOR EVENT
// ============================================================

if (languageSelector) {

    languageSelector.addEventListener(
        "change",
        function() {

            changeLanguage(this.value);

        }
    );

}


// ============================================================
// GOOGLE SHEETS SUBMISSION
// ============================================================

const submitButton =
    document.querySelector(".submit-section .primary-button");


if (submitButton) {

    submitButton.disabled = true;

}


// ============================================================
// CHECK FORM COMPLETION
// ============================================================

function checkFormCompletion() {

    if (!submitButton) return;


    const typingBoxes =
        document.querySelectorAll("textarea");


    if (typingBoxes.length < 3) {

        submitButton.disabled = true;

        return;

    }


    const flatTyping =
        typingBoxes[0].value.trim();

    const positiveTyping =
        typingBoxes[1].value.trim();

    const negativeTyping =
        typingBoxes[2].value.trim();


    const flatRating =
        document.querySelector(
            'input[name="flat-rating"]:checked'
        );


    const positiveRating =
        document.querySelector(
            'input[name="incline-rating"]:checked'
        );


    const negativeRating =
        document.querySelector(
            'input[name="decline-rating"]:checked'
        );


    submitButton.disabled = !(
        flatTyping &&
        positiveTyping &&
        negativeTyping &&
        flatRating &&
        positiveRating &&
        negativeRating
    );

}


// ============================================================
// LISTEN FOR TYPING
// ============================================================

document
    .querySelectorAll("textarea")
    .forEach(function(box) {

        box.addEventListener(
            "input",
            checkFormCompletion
        );

    });


// ============================================================
// LISTEN FOR LIKERT CHANGES
// ============================================================

document
    .querySelectorAll('input[type="radio"]')
    .forEach(function(radio) {

        radio.addEventListener(
            "change",
            checkFormCompletion
        );

    });


// ============================================================
// INITIAL FORM CHECK
// ============================================================

checkFormCompletion();


// ============================================================
// SUBMIT BUTTON
// ============================================================

if (submitButton) {

    submitButton.addEventListener(
        "click",
        submitResponses
    );

}


// ============================================================
// SUBMIT RESPONSES
// ============================================================

async function submitResponses() {

    const language =
        document.getElementById("language").value;

    const t =
        translations[language];


    // ========================================================
    // TYPING RESPONSES
    // ========================================================

    const typingBoxes =
        document.querySelectorAll("textarea");


    const flatTyping =
        typingBoxes[0].value.trim();

    const positiveTyping =
        typingBoxes[1].value.trim();

    const negativeTyping =
        typingBoxes[2].value.trim();


    // ========================================================
    // RATINGS
    // ========================================================

    const flatRating =
        document.querySelector(
            'input[name="flat-rating"]:checked'
        );


    const positiveRating =
        document.querySelector(
            'input[name="incline-rating"]:checked'
        );


    const negativeRating =
        document.querySelector(
            'input[name="decline-rating"]:checked'
        );


    // ========================================================
    // VALIDATION
    // ========================================================

    if (
        flatTyping === "" ||
        positiveTyping === "" ||
        negativeTyping === "" ||
        !flatRating ||
        !positiveRating ||
        !negativeRating
    ) {

        alert(t.incomplete);

        return;

    }


    // ========================================================
    // DISABLE SUBMIT BUTTON
    // ========================================================

    submitButton.disabled = true;

    submitButton.textContent = t.submitting;


    // ========================================================
    // DATA TO GOOGLE SHEETS
    // ========================================================

    const data = {

        language: language,

        flatTyping: flatTyping,

        flatRating: flatRating.value,

        positiveTyping: positiveTyping,

        positiveRating: positiveRating.value,

        negativeTyping: negativeTyping,

        negativeRating: negativeRating.value

    };


    // ========================================================
    // GOOGLE APPS SCRIPT URL
    // ========================================================

    const googleScriptURL =
        "https://script.google.com/macros/s/AKfycbzeUugicKuByQH2ZFaCCTywtPuNgC5TXNfLpQAxTuUYMrgyBMI10OncDD7Ua4nfYYhN/exec";


    // ========================================================
    // SEND DATA
    // ========================================================

    try {

        const response =
            await fetch(
                googleScriptURL,
                {

                    method: "POST",

                    redirect: "follow",

                    headers: {
                        "Content-Type":
                            "text/plain;charset=utf-8"
                    },

                    body:
                        JSON.stringify(data)

                }
            );


        // ====================================================
        // MARK STUDY AS COMPLETED
        // ====================================================

        localStorage.setItem(
            "studyCompleted",
            "true"
        );


        // ====================================================
        // GO TO THANK YOU PAGE
        // ====================================================

        window.location.href =
            "thankyou.html";

    }


    catch (error) {

        console.error(error);

        alert(t.submissionFailed);

        submitButton.disabled = false;

        submitButton.textContent =
            t.submit;

    }

}


// ============================================================
// START STUDY BUTTON
// ============================================================

const startStudyButton =
    document.getElementById("startStudyBtn");


if (startStudyButton) {

    startStudyButton.addEventListener(
        "click",
        function() {

            const firstPosture =
                document.querySelector(".posture-section");


            if (firstPosture) {

                firstPosture.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        }
    );

}


// ============================================================
// APPLY CURRENT LANGUAGE ON PAGE LOAD
// ============================================================

if (languageSelector) {

    changeLanguage(
        languageSelector.value || "en"
    );

}