document.addEventListener("DOMContentLoaded", function () {

    // Service navigation popup messages
    const boxAlerts = {
        "bank-account.html": "Opening Bank Account Services...",
        "aadhaar.html": "Opening Aadhaar Services...",
        "pan-card.html": "Opening PAN Card Services...",
        "voter-id.html": "Opening Voter ID Services...",
        "sports-certificate.html": "Opening Sports Certificate Services...",
        "passport.html": "Opening Passport Services...",
        "driving-licence.html": "Opening Driving Licence Services...",
        "ration-card.html": "Opening Ration Card Services...",
        "blood-donor.html": "Opening Blood Donor Services...",
        "digital-signature.html": "Opening Digital Signature Services...",
        "sim-card.html": "Opening SIM Card Services...",
        "scholarship.html": "Opening Scholarship Services...",
        "property-ownership.html": "Opening Property Ownership Services..."
    };

    // Event delegation for service links
    document.addEventListener("click", function (event) {

        const link = event.target.closest("a");

        if (!link) return;

        const targetPage = link.getAttribute("href");

        if (!targetPage) return;

        const pageName = targetPage.split("/").pop().toLowerCase();

        if (boxAlerts[pageName]) {
            alert(boxAlerts[pageName]);
        }

    });

});
