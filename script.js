
// API Configuration
const CLIENT_ID = "YOUR_CSC_API_KEY";
const API_URL = "https://api.countrystatecity.in/v1/countries";
const options = {
    headers: {
        "X-CSCAPI-KEY": CLIENT_ID,
    },
};

// DOM Elements
const countriesContainer = document.querySelector("#countries");

// Application Data
const countries = {
    All: [],
    Africa: [],
    Americas: [],
    Asia: [],
    Europe: [],
    Oceania: [],
    Polar: [],
};

const STORAGE_KEY = "countries_data";

// Initialize Application
(async function init() {
    try {
        let data;

        const cachedData = sessionStorage.getItem(STORAGE_KEY);

        if (cachedData) {
            console.log("Loading countries from session storage");

            data = JSON.parse(cachedData);
        } else {
            console.log("Fetching countries from API");

            data = await getCountriesData();
            sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }

        countries.All = data;

        data.forEach((country) => {
            if (countries[country.region]) {
                countries[country.region].push(country);
            }
        });

        renderCountries("All");
    } catch (error) {
        console.error("Initialization failed:", error);

        countriesContainer.innerHTML = `
            <p class="col-span-full py-10 text-center text-sm text-red-500">
                Failed to load countries. Please try again.
            </p>
        `;
    }
})();

document.querySelector("#all-regions").addEventListener("click", () => {
	renderCountries("All");
})

document.querySelector("#Africa").addEventListener("click", () => {
	renderCountries("Africa");
})

document.querySelector("#Americas").addEventListener("click", () => {
	renderCountries("Americas");
})

document.querySelector("#Asia").addEventListener("click", () => {
	renderCountries("Asia");
})

document.querySelector("#Europe").addEventListener("click", () => {
	renderCountries("Europe");
})

document.querySelector("#Oceania").addEventListener("click", () => {
	renderCountries("Oceania");
})

// Fetch Countries
async function getCountriesData() {
    const res = await fetch(API_URL, options);

    if (!res.ok) {
        throw new Error(`HTTP Error: ${res.status}`);
    }

    return await res.json();
}

// Render Countries
function renderCountries(region = "All") {
    countriesContainer.innerHTML = "";
    const selectedCountries = countries[region];

    if (!selectedCountries) {
        console.error("Invalid region:", region);
        return;
    }

    if (selectedCountries.length === 0) {
        countriesContainer.innerHTML = `
            <p class="col-span-full py-10 text-center text-sm text-slate-500">
                No countries found.
            </p>
        `;
        return;
    }

    const countryCards = selectedCountries.map((country) => {
        return countryCard(country);
	});
    
    countriesContainer.append(...countryCards);
}

// Create Single Country Card
function countryCard(country) {
    const article = document.createElement("article");

    article.className = "rounded-lg border border-slate-200 bg-white p-4";

    article.innerHTML = `
        <div class="flex items-center gap-3">
            <span class="flex h-10 w-10 items-center justify-center rounded-md bg-slate-100 text-sm font-semibold text-slate-700">
                ${country.iso2 || "N/A"}
            </span>

            <div>
                <h4 class="text-sm font-semibold text-slate-900">
                    ${country.name}
                    <span class="text-xs font-normal text-slate-400">
                        ${country.iso3 || ""}
                    </span>
                </h4>

                <p class="mt-1 text-xs text-slate-500">
                    ${country.native || country.name}
                </p>
            </div>
        </div>

        <div class="my-4 space-y-3 border-y border-slate-100 py-4 text-xs">

            <p class="flex justify-between">
                <span class="text-slate-500">
                    <i class="ri-building-line mr-2"></i>
                    Capital
                </span>
                <span class="font-medium">
                    ${country.capital || "N/A"}
                </span>
            </p>

            <p class="flex justify-between">
                <span class="text-slate-500">
                    <i class="ri-map-pin-line mr-2"></i>
                    Region
                </span>
                <span class="font-medium">
                    ${country.region || "N/A"}
                </span>
            </p>

            <p class="flex justify-between">
                <span class="text-slate-500">
                    <i class="ri-phone-line mr-2"></i>
                    Phone Code
                </span>
                <span class="font-medium">
                    +${country.phonecode || "N/A"}
                </span>
            </p>

        </div>

        <div class="flex items-center justify-between">
            <span class="text-[10px] text-slate-400">
                ${country.latitude || "N/A"}°,
                ${country.longitude || "N/A"}°
            </span>

            <button
                class="text-xs font-medium text-blue-600 hover:underline"
                data-country-code="${country.iso2}"
            >
                Dossier <i class="ri-arrow-right-line"></i>
            </button>
        </div>
    `;

    return article;
}
