const radioLocationForm = document.querySelector("#radio-location-form");
const radioLocationInput = document.querySelector("#radio-location-input");
const radioUseLocationButton = document.querySelector("#radio-use-location");
const radioStationSelect = document.querySelector("#radio-station-select");
const radioPlayer = document.querySelector("#radio-player");
const radioStatus = document.querySelector("#radio-status");
const radioLocationName = document.querySelector("#radio-location-name");

let stationLookupId = 0;
let stations = [];

function setRadioStatus(message) {
    radioStatus.textContent = message;
}

function clearRadioStations() {
    radioPlayer.pause();
    radioPlayer.removeAttribute("src");
    radioPlayer.load();
    radioPlayer.hidden = true;
    radioStationSelect.replaceChildren(new Option("Loading nearby stations...", ""));
    radioStationSelect.disabled = true;
    stations = [];
}

function readableLocation(address, displayName) {
    const locality = address.city || address.town || address.village || address.municipality || address.county;
    const parts = [locality, address.state, address.country].filter(Boolean);
    return parts.length ? parts.join(", ") : displayName;
}

async function lookupLocation(query) {
    const params = new URLSearchParams({
        addressdetails: "1",
        format: "jsonv2",
        limit: "1",
        q: query
    });
    const response = await fetch(`https://nominatim.openstreetmap.org/search?${params}`);
    if (!response.ok) {
        throw new Error("The location search service is unavailable. Try again shortly.");
    }

    const results = await response.json();
    if (!results.length || !results[0].address) {
        throw new Error("We couldn't find that location. Try a nearby city or ZIP code.");
    }

    const result = results[0];
    return {
        countryCode: result.address.country_code.toUpperCase(),
        displayName: readableLocation(result.address, result.display_name),
        state: result.address.state || result.address.region || ""
    };
}

async function lookupCurrentLocation() {
    if (!navigator.geolocation) {
        throw new Error("Location services aren't available in this browser. Search for a city or ZIP code instead.");
    }

    let position;
    try {
        position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject, {
                enableHighAccuracy: false,
                maximumAge: 300000,
                timeout: 12000
            });
        });
    } catch {
        throw new Error("We couldn't access your location. Allow location access or search for a city or ZIP code instead.");
    }

    const params = new URLSearchParams({
        format: "jsonv2",
        lat: String(position.coords.latitude),
        lon: String(position.coords.longitude),
        zoom: "10"
    });
    const response = await fetch(`https://nominatim.openstreetmap.org/reverse?${params}`);
    if (!response.ok) {
        throw new Error("We couldn't identify your area. Search for a city or ZIP code instead.");
    }

    const result = await response.json();
    if (!result.address || !result.address.country_code) {
        throw new Error("We couldn't identify your area. Search for a city or ZIP code instead.");
    }

    return {
        countryCode: result.address.country_code.toUpperCase(),
        displayName: readableLocation(result.address, result.display_name),
        state: result.address.state || result.address.region || ""
    };
}

async function fetchStations(location, requestId) {
    clearRadioStations();
    radioLocationName.textContent = location.displayName;
    setRadioStatus(`Looking for stations near ${location.displayName}...`);

    const params = new URLSearchParams({
        countrycode: location.countryCode,
        hidebroken: "true",
        is_https: "true",
        limit: "100",
        order: "clickcount",
        codec: "MP3",
        reverse: "true"
    });
    if (location.state) {
        params.set("state", location.state);
    }

    const response = await fetch(`https://de1.api.radio-browser.info/json/stations/search?${params}`);
    if (!response.ok) {
        throw new Error("The station directory is unavailable. Please try again later.");
    }

    let results = await response.json();
    if (requestId !== stationLookupId) return;

    results = results.filter((station) => {
        const streamUrl = station.url_resolved || station.url;
        return station.lastcheckok === 1 && station.hls === 0 && station.codec === "MP3" &&
            streamUrl && streamUrl.startsWith("https://");
    });

    if (!results.length && location.state) {
        params.delete("state");
        const countryResponse = await fetch(`https://de1.api.radio-browser.info/json/stations/search?${params}`);
        if (!countryResponse.ok) {
            throw new Error("The station directory is unavailable. Please try again later.");
        }
        results = await countryResponse.json();
        if (requestId !== stationLookupId) return;
        results = results.filter((station) => {
            const streamUrl = station.url_resolved || station.url;
            return station.lastcheckok === 1 && station.hls === 0 && station.codec === "MP3" &&
                streamUrl && streamUrl.startsWith("https://");
        });
    }

    if (!results.length) {
        throw new Error(`No working MP3 stations were found near ${location.displayName}. Try another location.`);
    }

    stations = results;
    radioStationSelect.replaceChildren();
    stations.forEach((station, index) => {
        const option = new Option(
            `${station.name} — ${station.state || station.country || location.displayName}`,
            String(index)
        );
        radioStationSelect.add(option);
    });
    radioStationSelect.disabled = false;
    selectRadioStation();

    const localStationCount = stations.filter((station) => station.state === location.state).length;
    const broaderSearch = location.state && localStationCount === 0;
    setRadioStatus(
        broaderSearch
            ? `No verified stations were listed for ${location.state}; showing working HTTPS stations from ${location.displayName.split(",").pop().trim()}.`
            : `Found ${stations.length} working station${stations.length === 1 ? "" : "s"} near ${location.displayName}. Press Play to listen.`
    );
}

function selectRadioStation() {
    const station = stations[Number(radioStationSelect.value)];
    if (!station) return;

    const streamUrl = station.url_resolved || station.url;
    radioPlayer.pause();
    radioPlayer.src = streamUrl;
    radioPlayer.hidden = false;
    radioPlayer.load();
    radioPlayer.setAttribute("aria-label", `Listen to ${station.name}`);
}

async function runLocationLookup(locationPromise) {
    const requestId = ++stationLookupId;
    clearRadioStations();

    try {
        setRadioStatus("Finding your listening area...");
        const location = await locationPromise;
        if (requestId !== stationLookupId) return;
        await fetchStations(location, requestId);
    } catch (error) {
        if (requestId !== stationLookupId) return;
        const message = error instanceof Error
            ? error.message
            : "We couldn't find stations for that location.";
        setRadioStatus(message);
    }
}

radioLocationForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const query = radioLocationInput.value.trim();
    if (query) {
        runLocationLookup(lookupLocation(query));
    }
});

radioUseLocationButton.addEventListener("click", () => {
    runLocationLookup(lookupCurrentLocation());
});

radioStationSelect.addEventListener("change", selectRadioStation);

radioPlayer.addEventListener("error", () => {
    if (!radioPlayer.hidden) {
        setRadioStatus("This station couldn't be played. Choose another station from the list.");
    }
});
