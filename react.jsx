
const { useState, useEffect } = React;

// ==========================================
// 1. CIVICEASE SERVICES
// ==========================================

const SERVICES = [
    {
        page: "bank-account.html",
        title: "Bank Account",
        icon: "🏦",
        desc: "Learn how to open a bank account and convert a minor account into a major account.",
        cat: "Finance & Property"
    },
    {
        page: "aadhaar.html",
        title: "Aadhaar Card",
        icon: "🆔",
        desc: "Get guidance on Aadhaar enrolment, updating personal details and downloading your Aadhaar.",
        cat: "Identity"
    },
    {
        page: "pan-card.html",
        title: "PAN Card",
        icon: "💳",
        desc: "Explore how to apply for a PAN card, make corrections and download your e-PAN.",
        cat: "Identity"
    },
    {
        page: "voter-id.html",
        title: "Voter ID",
        icon: "👥",
        desc: "Find information about voter registration, corrections and voter ID services.",
        cat: "Identity"
    },
    {
        page: "passport.html",
        title: "Passport",
        icon: "📘",
        desc: "Understand the passport application, renewal and appointment process.",
        cat: "Identity"
    },
    {
        page: "driving-licence.html",
        title: "Driving Licence",
        icon: "🚘",
        desc: "Learn about learner's licences, permanent licences and international driving permits.",
        cat: "Identity"
    },
    {
        page: "ration-card.html",
        title: "Ration Card",
        icon: "🛒",
        desc: "Get information about applying for a ration card, adding members and making updates.",
        cat: "Identity"
    },
    {
        page: "blood-donor.html",
        title: "Blood Donor",
        icon: "🩸",
        desc: "Discover blood donation information and ways to connect with blood donation services.",
        cat: "Health & Digital"
    },
    {
        page: "digital-signature.html",
        title: "Digital Signature",
        icon: "✍️",
        desc: "Understand digital signature certificates and their application process.",
        cat: "Health & Digital"
    },
    {
        page: "sim-card.html",
        title: "SIM Card",
        icon: "📱",
        desc: "Learn about getting a new SIM card, completing KYC and managing SIM services.",
        cat: "Health & Digital"
    },
    {
        page: "scholarship.html",
        title: "Scholarship",
        icon: "🎓",
        desc: "Explore scholarship opportunities, eligibility requirements and application procedures.",
        cat: "Education & Sports"
    },
    {
        page: "property-ownership.html",
        title: "Property Ownership",
        icon: "🏠",
        desc: "Find guidance on property documents, ownership records and registration services.",
        cat: "Finance & Property"
    },
    {
        page: "sports-certificate.html",
        title: "Sports Certificate",
        icon: "🏅",
        desc: "Learn about sports certificates, eligibility and the application process.",
        cat: "Education & Sports"
    },

]


// ==========================================
// 2. CATEGORIES
// ==========================================

const CATEGORIES = [
    "All",
    "Identity",
    "Finance & Property",
    "Education & Sports",
    "Health & Digital",
    "Saved"
];


// ==========================================
// 3. SERVICE CARD COMPONENT
// ==========================================

function ServiceCard({ service, saved, onToggle }) {

    return (
        <a className="card" href={service.page}>

            {/* Favourite button */}
            <span
                className={"star-btn" + (saved ? " saved" : "")}
                role="button"
                tabIndex="0"
                aria-label={
                    saved
                        ? "Remove from saved"
                        : "Save this service"
                }
                onClick={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    onToggle(service.page);
                }}
                onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        e.stopPropagation();
                        onToggle(service.page);
                    }
                }}
            >
                {saved ? "★" : "☆"}
            </span>

            {/* Service icon and title */}
            <h2>
                <span className="service-icon">
                    {service.icon}
                </span>

                {service.title}
            </h2>

            {/* Service description */}
            <p>{service.desc}</p>

        </a>
    );
}


// ==========================================
// 4. MAIN SERVICE EXPLORER COMPONENT
// ==========================================

function ServiceExplorer() {

    // Search state
    const [query, setQuery] = useState("");

    // Category state
    const [category, setCategory] = useState("All");

    // Load previously saved services
    const [saved, setSaved] = useState(() => {

        try {
            const stored = localStorage.getItem("civicease-saved");

            return stored ? JSON.parse(stored) : [];

        } catch (error) {
            return [];
        }

    });


    // Save favourites whenever the saved list changes
    useEffect(() => {

        localStorage.setItem(
            "civicease-saved",
            JSON.stringify(saved)
        );

    }, [saved]);


    // Add or remove a favourite service
    const toggleSaved = (page) => {

        setSaved((list) => {

            if (list.includes(page)) {

                return list.filter((p) => p !== page);

            } else {

                return [...list, page];

            }

        });

    };


    // Search and filtering logic
    const searchText = query.toLowerCase().trim();

    const matches = (service) => {

        const categoryMatch =
            category === "All" ||
            (
                category === "Saved"
                    ? saved.includes(service.page)
                    : service.cat === category
            );

        const searchMatch =
            (
                service.title + " " + service.desc
            )
            .toLowerCase()
            .includes(searchText);

        return categoryMatch && searchMatch;

    };


    // Get only matching services
    const filteredServices = SERVICES.filter(matches);

    // Number of matching services
    const count = filteredServices.length;


    // ==========================================
    // 5. DISPLAY HOMEPAGE
    // ==========================================

    return (

        <>

            {/* Search bar */}
            <div className="search-container">

                <input
                    id="serviceSearch"
                    type="text"
                    placeholder="🔍 Search for a service..."
                    aria-label="Search for a service"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />

            </div>


            {/* Category filter buttons */}
            <div className="container">

                <div className="row justify-content-center g-2 mb-3">

                    {CATEGORIES.map((c) => (

                        <div className="col-auto" key={c}>

                            <button
                                type="button"
                                className={
                                    "filter-btn" +
                                    (category === c ? " active" : "")
                                }
                                onClick={() => setCategory(c)}
                            >

                                {c === "Saved"
                                    ? `★ Saved (${saved.length})`
                                    : c
                                }

                            </button>

                        </div>

                    ))}

                </div>


                {/* Service count */}
                <div className="row justify-content-center">

                    <div className="col-auto">

                        <span className="count-badge">

                            Showing {count} of {SERVICES.length} services

                        </span>

                    </div>

                </div>

            </div>


            {/* No results message */}
            {count === 0 && (

                <p className="no-results">

                    {category === "Saved" && saved.length === 0
                        ? "No saved services yet. Click ☆ on a card to save it."
                        : "No services found. Please try another keyword."
                    }

                </p>

            )}


            {/* Service cards */}
            <section className="grid" id="services">

                {filteredServices.map((service) => (

                    <ServiceCard
                        key={service.page}
                        service={service}
                        saved={saved.includes(service.page)}
                        onToggle={toggleSaved}
                    />

                ))}

            </section>

        </>

    );

}


// ==========================================
// 6. CONNECT REACT TO HOMEPAGE.HTML
// ==========================================

const rootElement = document.getElementById("react-root");

if (rootElement) {

    ReactDOM.createRoot(rootElement).render(
        <ServiceExplorer />
    );

} else {

    console.error("CivicEase React root element was not found.");

}
