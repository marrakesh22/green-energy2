// =============================================
//  Green Energy — main.js
// =============================================

// Load images on page-load
function preloader() {
    const imagesList = [
        "./img/img-1.jpg",
        "./img/img-2.jpg",
        "./img/img-3.jpg"
    ];
    const images = [];
    for (let i = 0; i < imagesList.length; i++) {
        images[i] = new Image();
        images[i].src = imagesList[i];
    }

    // Images ready to be used:
    console.log(`Preloaded images:\n\t${images[0].src}\n\t${images[1].src}\n\t${images[2].src}`);
}
window.addEventListener("load", preloader);


// Get all buttons in a NODE LIST
const buttons = document.querySelectorAll(".sol-btn");

// Resource object — stores dynamic content for each solution
const resources = {
    solar: {
        headingContent: "Affordable Home Solar Panels",
        bodyText: `Solar energy has never been more within reach for the average homeowner. 
                   Thanks to dramatic drops in photovoltaic panel prices — falling over 90% in the last decade — 
                   a standard 6kW residential system now costs between $12,000 and $18,000 before incentives. 
                   With federal tax credits covering up to 30% of installation costs, and many states offering 
                   additional rebates, the real out-of-pocket expense can drop to under $10,000. Spread over 
                   a 10-year financing plan, that's often less than your current electricity bill. Most systems 
                   pay for themselves within 6–8 years and produce clean power for 25+ years. 
                   Community solar programs also let renters and those without suitable rooftops subscribe 
                   to a shared local array and see immediate savings on their utility bills — no installation required.`,
        imgUrl: "./img/img-1.jpg",
        imgAlt: "Solar panels on a residential rooftop"
    },
    wind: {
        headingContent: "Small-Scale Wind Energy at Home",
        bodyText: `You don't need to live near a giant wind farm to benefit from wind power. 
                   Small residential wind turbines — typically 1–10 kW — can be installed on 
                   rural or semi-rural properties for as little as $3,000 to $15,000, depending on size. 
                   These compact turbines generate electricity whenever the wind blows, complementing 
                   solar panels perfectly during overcast or winter months when sun is scarce. 
                   The U.S. federal investment tax credit applies to small wind installations too, 
                   cutting costs by up to 30%. In many areas, excess power generated can be fed back 
                   into the grid through net-metering programs, earning credits on your electricity bill. 
                   For households with average wind speeds of 10+ mph, a small turbine can offset 
                   25–100% of energy use, making it a genuinely practical and affordable clean energy option.`,
        imgUrl: "./img/img-2.jpg",
        imgAlt: "Small residential wind turbine in a backyard"
    },
    grants: {
        headingContent: "Government Grants & Rebates",
        bodyText: `One of the most overlooked paths to affordable green energy is the wide range of 
                   government incentives available at the federal, state, and local levels. 
                   The Inflation Reduction Act extended and expanded the Residential Clean Energy Credit, 
                   offering a 30% tax credit on solar, wind, battery storage, and heat pump installations 
                   through 2032. Low- and moderate-income households may qualify for additional grants 
                   under programs like the HOMES Rebate and High-Efficiency Electric Home Rebate Act (HEEHRA), 
                   which can cover up to $14,000 in home electrification upgrades. Many utility companies 
                   also offer their own rebate programs for energy-efficient appliances and smart thermostats. 
                   Websites like DSIRE (Database of State Incentives for Renewables & Efficiency) list every 
                   available program by zip code, making it easy to find money you may not know exists. 
                   Don't leave savings on the table — research what's available in your area today.`,
        imgUrl: "./img/img-3.jpg",
        imgAlt: "Person reviewing government energy grant documents"
    }
};

// Get reference to the HTML container that will be dynamically loaded
const contentContainer = document.getElementById("content-container");

// The first button already has id="active-button" in HTML (hard-coded),
// and the first content is hard-coded in HTML on page load.

// handleSelection function
function handleSelection(event) {
    // Remove id="active-button" from whichever button currently has it
    for (let i = 0; i < buttons.length; i++) {
        if (buttons[i].hasAttribute("id")) {
            buttons[i].removeAttribute("id");
        }
    }

    // Set id="active-button" on the clicked button
    event.target.setAttribute("id", "active-button");

    // Check which button was clicked and load the corresponding content
    const btnText = event.target.textContent;
    let selected;

    if (btnText === "Solar Panels") {
        selected = resources.solar;
    } else if (btnText === "Wind Energy") {
        selected = resources.wind;
    } else if (btnText === "Green Grants") {
        selected = resources.grants;
    }

    // Inject dynamic HTML into the content container
    const { headingContent, imgUrl, imgAlt, bodyText } = selected;
    contentContainer.innerHTML = `
        <h2>${headingContent}</h2>
        <img src="${imgUrl}" alt="${imgAlt}">
        <p>${bodyText}</p>
    `;
}

// Register all buttons to the click event
for (let i = 0; i < buttons.length; i++) {
    buttons[i].addEventListener("click", handleSelection);
}
