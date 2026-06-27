// --- MOTOSEEK APP CONFIGURATION & LOGIC ---

// Curated high-quality database of featured motorcycles for instant loading
const DEFAULT_DB = [
    {
        make: "Ducati",
        model: "Panigale V4 R",
        year: "2023",
        price: "RM 245,900",
        type: "Superbike",
        displacement: "998 cc",
        power: "218 hp",
        weight: "172 kg",
        top_speed: "186+ mph",
        description: "The Ducati Panigale V4 R is a track-ready superbike that brings MotoGP technology to the street. Equipped with aerodynamic wings, a Desmosedici Stradale R engine, and state-of-the-art electronics.",
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop",
        wikiUrl: "https://en.wikipedia.org/wiki/Ducati_Panigale_V4"
    },
    {
        make: "Kawasaki",
        model: "Ninja H2 Carbon",
        year: "2022",
        price: "RM 165,000",
        type: "Hypersport",
        displacement: "998 cc",
        power: "228 hp",
        weight: "238 kg",
        top_speed: "209 mph",
        description: "The Kawasaki Ninja H2 is a 'supercharged hypersport' class motorcycle, featuring a centrifugal supercharger, carbon fiber upper cowl, and a high-tensile steel trellis frame for extreme high-speed stability.",
        image: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?q=80&w=800&auto=format&fit=crop",
        wikiUrl: "https://en.wikipedia.org/wiki/Kawasaki_Ninja_H2"
    },
    {
        make: "BMW",
        model: "S 1000 RR",
        year: "2023",
        price: "RM 108,500",
        type: "Superbike",
        displacement: "999 cc",
        power: "205 hp",
        weight: "197 kg",
        top_speed: "188 mph",
        description: "A high-performance sport bike designed for maximum agility and dynamic performance. Features BMW ShiftCam technology, an updated aerodynamic design, and advanced racing assistance systems.",
        image: "https://images.unsplash.com/photo-1599819811279-d5ad9cccf838?q=80&w=800&auto=format&fit=crop",
        wikiUrl: "https://en.wikipedia.org/wiki/BMW_S1000RR"
    },
    {
        make: "Yamaha",
        model: "YZF-R1M",
        year: "2023",
        price: "RM 139,888",
        type: "Superbike",
        displacement: "998 cc",
        power: "197 hp",
        weight: "202 kg",
        top_speed: "186 mph",
        description: "The YZF-R1M is Yamaha's most advanced production motorcycle. It features Öhlins Electronic Racing Suspension, carbon fiber bodywork, and a communication control unit for detailed track telemetry logging.",
        image: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=800&auto=format&fit=crop",
        wikiUrl: "https://en.wikipedia.org/wiki/Yamaha_YZF-R1"
    },
    {
        make: "Suzuki",
        model: "Hayabusa GSX1300R",
        year: "2022",
        price: "RM 111,200",
        type: "Hypersport",
        displacement: "1340 cc",
        power: "187 hp",
        weight: "264 kg",
        top_speed: "186 mph",
        description: "The legendary Suzuki Hayabusa is renowned for its smooth, massive power delivery, comfortable sport-touring ergonomics, and iconic aerodynamic silhouette that established the speed limits of modern motorcycles.",
        image: "https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=800&auto=format&fit=crop",
        wikiUrl: "https://en.wikipedia.org/wiki/Suzuki_Hayabusa"
    },
    {
        make: "KTM",
        model: "1290 Super Duke R",
        year: "2023",
        price: "RM 123,500",
        type: "Naked",
        displacement: "1301 cc",
        power: "180 hp",
        weight: "189 kg",
        top_speed: "180 mph",
        description: "Affectionately known as 'The Beast', this high-performance naked bike packs a massive LC8 V-twin engine in a lightweight trellis chassis, offering extreme torque and sharp, precise handling.",
        image: "https://images.unsplash.com/photo-1605515298946-d062f2e9da53?q=80&w=800&auto=format&fit=crop",
        wikiUrl: "https://en.wikipedia.org/wiki/KTM_1290_Super_Duke_R"
    },
    {
        make: "Honda",
        model: "CBR1000RR-R Fireblade SP",
        year: "2023",
        price: "RM 198,000",
        type: "Superbike",
        displacement: "1000 cc",
        power: "215 hp",
        weight: "201 kg",
        top_speed: "186 mph",
        description: "Built for the track with direct input from HRC (Honda Racing Corporation). It features an ultra-compact inline-4 engine utilizing RC213V MotoGP technology, active Öhlins suspension, and advanced aerodynamics.",
        image: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=800&auto=format&fit=crop",
        wikiUrl: "https://en.wikipedia.org/wiki/Honda_CBR1000RR"
    },
    {
        make: "Triumph",
        model: "Bonneville T120",
        year: "2023",
        price: "RM 85,900",
        type: "Cruiser",
        displacement: "1200 cc",
        power: "79 hp",
        weight: "236 kg",
        top_speed: "115 mph",
        description: "The Triumph Bonneville T120 is a premium modern classic motorcycle that pairs iconic British heritage styling with modern fuel injection, ride-by-wire throttle, and a high-torque 1200cc parallel twin.",
        image: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800&auto=format&fit=crop",
        wikiUrl: "https://en.wikipedia.org/wiki/Triumph_Bonneville_T120"
    }
];

// --- WIKIPEDIA DYNAMIC SCRAPER SERVICE (KEYLESS) ---
const WikiService = {
    // Cache queries in localStorage to speed up subsequent requests
    cache: JSON.parse(localStorage.getItem('motoseek_wiki_cache')) || {},

    saveCache: function() {
        localStorage.setItem('motoseek_wiki_cache', JSON.stringify(this.cache));
    },

    // Estimate price range based on brand and engine displacement
    estimatePrice: function(make, displacement, type) {
        let base = 25000;
        const brand = String(make).toLowerCase();
        
        if (brand.includes("ducati") || brand.includes("mv agusta") || brand.includes("bimota")) {
            base = 135000;
        } else if (brand.includes("bmw") || brand.includes("harley") || brand.includes("indian") || brand.includes("triumph")) {
            base = 80000;
        } else if (brand.includes("ktm") || brand.includes("aprilia") || brand.includes("husqvarna")) {
            base = 55000;
        } else if (brand.includes("vespa")) {
            base = 22000;
        }

        // Adjust by engine displacement
        const ccMatch = String(displacement).match(/(\d+)\s*cc/i);
        if (ccMatch) {
            const cc = parseInt(ccMatch[1]);
            if (cc > 1100) base *= 1.9;
            else if (cc > 750) base *= 1.4;
            else if (cc > 400) base *= 0.9;
            else if (cc < 200) base *= 0.35;
        } else {
            // Adjust by type
            const t = String(type).toLowerCase();
            if (t.includes("superbike") || t.includes("hypersport")) base *= 1.6;
            else if (t.includes("naked")) base *= 0.95;
            else if (t.includes("cruiser") || t.includes("touring")) base *= 1.25;
        }

        // Randomize slightly for realistic variation
        const randomFactor = 0.95 + (Math.random() * 0.1);
        const finalPrice = Math.round((base * randomFactor) / 100) * 100;
        
        return "RM " + finalPrice.toLocaleString();
    },

    // Query Wikipedia OpenSearch to get best matching pages
    searchBikes: async function(query) {
        const cacheKey = query.trim().toLowerCase();
        if (this.cache[cacheKey]) {
            return this.cache[cacheKey];
        }

        // Wikipedia OpenSearch API
        const searchUrl = `https://en.wikipedia.org/w/api.php?action=opensearch&search=${encodeURIComponent(query + ' motorcycle')}&limit=6&namespace=0&format=json&origin=*`;
        
        try {
            const res = await fetch(searchUrl);
            const searchData = await res.json();
            const titles = searchData[1] || [];
            
            if (titles.length === 0) return [];
            
            // Retrieve details for matching pages in parallel
            const bikesPromises = titles.map(title => this.fetchBikeDetails(title));
            const bikesResults = await Promise.all(bikesPromises);
            
            // Filter out null/invalid entries (i.e. articles that aren't motorcycles)
            const validBikes = bikesResults.filter(bike => bike !== null);
            
            this.cache[cacheKey] = validBikes;
            this.saveCache();
            return validBikes;
        } catch (e) {
            console.error("Wikipedia search failed", e);
            return [];
        }
    },

    // Fetch and parse details of a single Wikipedia page
    fetchBikeDetails: async function(title) {
        try {
            // 1. Fetch Summary Rest API (description & thumbnail image)
            const summaryUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(title.replace(/ /g, '_'))}`;
            const summaryRes = await fetch(summaryUrl);
            
            if (!summaryRes.ok) return null;
            const summary = await summaryRes.json();

            // Perform simple keyword check on summary to ensure it's a vehicle/motorcycle
            const extractText = (summary.extract || "").toLowerCase();
            const titleText = (summary.title || "").toLowerCase();
            
            const isVehicle = extractText.includes("motorcycle") || 
                              extractText.includes("scooter") || 
                              extractText.includes("motorbike") ||
                              extractText.includes("cruiser") ||
                              extractText.includes("superbike") ||
                              extractText.includes("naked bike") ||
                              extractText.includes("chopper") ||
                              extractText.includes("moped") ||
                              extractText.includes("sport bike") ||
                              extractText.includes("bmw r") ||
                              titleText.includes("ducati") ||
                              titleText.includes("kawasaki") ||
                              titleText.includes("yamaha") ||
                              titleText.includes("honda cbr");
                              
            if (!isVehicle) return null;

            // 2. Fetch Parse API (HTML for Infobox parsing)
            const parseUrl = `https://en.wikipedia.org/w/api.php?action=parse&page=${encodeURIComponent(title)}&prop=text&section=0&format=json&origin=*`;
            const parseRes = await fetch(parseUrl);
            const parseData = await parseRes.json();
            
            if (!parseData.parse || !parseData.parse.text) return null;
            
            const htmlContent = parseData.parse.text["*"];
            const parser = new DOMParser();
            const doc = parser.parseFromString(htmlContent, 'text/html');
            const infobox = doc.querySelector('.infobox');
            
            const specs = {
                make: "",
                model: summary.title || title,
                year: "2023",
                displacement: "N/A",
                power: "N/A",
                weight: "N/A",
                top_speed: "N/A",
                type: "Cruiser"
            };

            // Heuristically extract Brand (Make) from Title
            const popularBrands = ["Ducati", "Kawasaki", "BMW", "Yamaha", "Suzuki", "KTM", "Honda", "Triumph", "Harley-Davidson", "Aprilia", "Moto Guzzi", "Indian", "Husqvarna", "Royal Enfield", "MV Agusta", "Benelli"];
            for (const b of popularBrands) {
                if (title.toLowerCase().includes(b.toLowerCase())) {
                    specs.make = b;
                    break;
                }
            }
            if (!specs.make) {
                specs.make = title.split(' ')[0]; // fallback to first word
            }

            // Clean up Model Name (strip manufacturer name from start if duplicated)
            if (specs.model.startsWith(specs.make)) {
                specs.model = specs.model.replace(specs.make, '').trim();
            }

            // Parse Infobox Rows
            if (infobox) {
                const rows = infobox.querySelectorAll('tr');
                rows.forEach(row => {
                    const th = row.querySelector('.infobox-label') || row.querySelector('th');
                    const td = row.querySelector('.infobox-data') || row.querySelector('td');
                    
                    if (th && td) {
                        const label = th.textContent.trim().toLowerCase();
                        const val = td.textContent.replace(/\[\d+\]/g, '').trim(); // strip wiki footnotes [1]

                        if (label.includes("manufacturer") || label.includes("maker") || label.includes("brand")) {
                            if (!specs.make || specs.make === title.split(' ')[0]) {
                                specs.make = val.split(/[,\n]/)[0].trim();
                            }
                        } else if (label.includes("production") || label.includes("years") || label.includes("model years")) {
                            // Extract a 4 digit year
                            const yearMatch = val.match(/\b(19\d{2}|20\d{2})\b/);
                            if (yearMatch) specs.year = yearMatch[1];
                        } else if (label.includes("engine") || label.includes("displacement")) {
                            // Extract cc displacement if present
                            const ccMatch = val.match(/(\d+(?:,\d+)?\s*c{2,3}|\d+\.\d+\s*L)/i);
                            specs.displacement = ccMatch ? ccMatch[1] : val.split('\n')[0].substring(0, 45);
                        } else if (label.includes("power")) {
                            // Extract horsepower (hp)
                            const hpMatch = val.match(/(\d+(?:\.\d+)?\s*(?:hp|bhp|horsepower|kW))/i);
                            specs.power = hpMatch ? hpMatch[1] : val.split('\n')[0].substring(0, 45);
                        } else if (label.includes("weight") || label.includes("wet weight") || label.includes("dry weight") || label.includes("mass")) {
                            // Extract kg or lb
                            const kgMatch = val.match(/(\d+(?:\.\d+)?\s*kg|\d+(?:\.\d+)?\s*lb)/i);
                            specs.weight = kgMatch ? kgMatch[1] : val.split('\n')[0].substring(0, 30);
                        } else if (label.includes("top speed")) {
                            const speedMatch = val.match(/(\d+(?:\.\d+)?\s*(?:mph|km\/h|kph))/i);
                            specs.top_speed = speedMatch ? speedMatch[1] : val.split('\n')[0].substring(0, 30);
                        } else if (label.includes("class")) {
                            specs.type = val.split(/[,\n]/)[0].trim();
                        }
                    }
                });
            }

            // Post-processing cleanup & defaults
            if (specs.displacement === "N/A" || !specs.displacement) {
                const ccMatch = extractText.match(/(\d+)\s*cc/i);
                if (ccMatch) specs.displacement = ccMatch[1] + " cc";
            }
            if (specs.power === "N/A" || !specs.power) {
                const hpMatch = extractText.match(/(\d+)\s*hp/i);
                if (hpMatch) specs.power = hpMatch[1] + " hp";
            }
            if (specs.weight === "N/A" || !specs.weight) {
                const kgMatch = extractText.match(/(\d+)\s*kg/i);
                if (kgMatch) specs.weight = kgMatch[1] + " kg";
            }
            
            // Standardize Class mapping
            let bikeClass = specs.type.toLowerCase();
            if (bikeClass.includes("superbike") || bikeClass.includes("sport") || bikeClass.includes("racing")) {
                specs.type = "Superbike";
            } else if (bikeClass.includes("naked") || bikeClass.includes("streetfighter") || bikeClass.includes("standard")) {
                specs.type = "Naked";
            } else if (bikeClass.includes("cruiser") || bikeClass.includes("bobber") || bikeClass.includes("chopper")) {
                specs.type = "Cruiser";
            } else if (bikeClass.includes("touring") || bikeClass.includes("bagger")) {
                specs.type = "Touring";
            } else if (bikeClass.includes("dual") || bikeClass.includes("adventure") || bikeClass.includes("enduro") || bikeClass.includes("off-road")) {
                specs.type = "Adventure";
            } else if (bikeClass.includes("hypersport") || bikeClass.includes("speed")) {
                specs.type = "Hypersport";
            } else {
                specs.type = "Sport";
            }

            // Build full consolidated object
            return {
                make: specs.make || "Unknown",
                model: specs.model || "Unknown",
                year: specs.year || "2023",
                price: this.estimatePrice(specs.make, specs.displacement, specs.type),
                type: specs.type,
                displacement: specs.displacement,
                power: specs.power,
                weight: specs.weight,
                top_speed: specs.top_speed,
                description: summary.extract || `The ${specs.model} is a high-performance machine from ${specs.make}.`,
                image: summary.thumbnail ? summary.thumbnail.source : 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800',
                wikiUrl: summary.content_urls ? summary.content_urls.desktop.page : `https://en.wikipedia.org/wiki/${encodeURIComponent(title)}`
            };
        } catch (err) {
            console.warn(`Error compiling details for ${title}:`, err);
            return null;
        }
    }
};

// --- API-NINJAS INTEGRATION SERVICE ---
const NinjasService = {
    fetchBikes: async function(query, apiKey) {
        let url = `https://api.api-ninjas.com/v1/motorcycles?make=${encodeURIComponent(query)}`;
        const parts = query.split(' ');
        if (parts.length > 1) {
            url = `https://api.api-ninjas.com/v1/motorcycles?make=${encodeURIComponent(parts[0])}&model=${encodeURIComponent(parts.slice(1).join(' '))}`;
        }

        try {
            let res = await fetch(url, { headers: { 'X-Api-Key': apiKey } });
            let data = await res.json();
            
            if (data.length === 0) {
                // Retry by model only
                res = await fetch(`https://api.api-ninjas.com/v1/motorcycles?model=${encodeURIComponent(query)}`, { headers: { 'X-Api-Key': apiKey } });
                data = await res.json();
            }

            // Map and format Ninja objects into standard layout
            return data.map(bike => {
                const make = bike.make || "Unknown";
                const model = bike.model || "Unknown";
                const displacement = bike.displacement || "N/A";
                const power = bike.power || "N/A";
                const weight = bike.wet_weight || bike.dry_weight || "N/A";
                
                return {
                    make: make,
                    model: model,
                    year: bike.year || "2023",
                    price: WikiService.estimatePrice(make, displacement, bike.type || "Sport"),
                    type: bike.type || "Sport",
                    displacement: displacement.includes("cc") ? displacement : displacement + " cc",
                    power: power,
                    weight: weight.includes("kg") ? weight : weight + " kg",
                    top_speed: bike.top_speed || "N/A",
                    description: `Technical specifications for the ${make} ${model} motorcycle. Type: ${bike.type || 'N/A'}. Transmission: ${bike.transmission || 'N/A'}.`,
                    image: 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=800', // fallback, will lazy-load via Wiki later
                    wikiUrl: `https://en.wikipedia.org/wiki/${encodeURIComponent(make + ' ' + model)}`
                };
            });
        } catch (e) {
            console.error("API-Ninjas fetch failed", e);
            throw e;
        }
    }
};

// --- MOTORCYCLE COMPARISON drawer SERVICE ---
const CompareService = {
    list: [], // max 3 elements

    toggle: function(bike, element) {
        const idx = this.list.findIndex(b => b.model === bike.model && b.make === bike.make);
        
        if (idx > -1) {
            // Remove
            this.list.splice(idx, 1);
            if (element) element.classList.remove('comparing');
        } else {
            // Add
            if (this.list.length >= 3) {
                alert("You can compare a maximum of 3 machines at once.");
                const checkbox = element.querySelector('.compare-checkbox');
                if (checkbox) checkbox.checked = false;
                return;
            }
            this.list.push(bike);
            if (element) element.classList.add('comparing');
        }
        
        this.updateDrawer();
    },

    remove: function(index) {
        const removed = this.list.splice(index, 1)[0];
        
        // Uncheck in UI grid if visible
        const cards = document.querySelectorAll('.bike-card');
        cards.forEach(card => {
            const title = card.querySelector('.card-title').innerText;
            const brand = card.querySelector('.card-brand').innerText;
            if (title === removed.model && brand === removed.make) {
                card.classList.remove('comparing');
                const checkbox = card.querySelector('.compare-checkbox');
                if (checkbox) checkbox.checked = false;
            }
        });

        this.updateDrawer();
    },

    clear: function() {
        this.list = [];
        const cards = document.querySelectorAll('.bike-card');
        cards.forEach(card => {
            card.classList.remove('comparing');
            const checkbox = card.querySelector('.compare-checkbox');
            if (checkbox) checkbox.checked = false;
        });
        this.updateDrawer();
    },

    updateDrawer: function() {
        const drawer = document.getElementById('compare-drawer');
        const container = document.getElementById('compare-items-container');
        
        container.innerHTML = '';
        
        if (this.list.length === 0) {
            drawer.classList.remove('active');
            return;
        }

        this.list.forEach((bike, index) => {
            const card = document.createElement('div');
            card.className = 'compare-thumb-card';
            card.innerHTML = `
                <img src="${bike.image}" alt="${bike.model}" class="compare-thumb-img">
                <div class="compare-thumb-info">
                    <div style="font-size:9px; color:var(--accent); font-weight:700;">${bike.make}</div>
                    <div class="compare-thumb-info-title">${bike.model}</div>
                </div>
                <button class="compare-thumb-remove" onclick="CompareService.remove(${index})"><i class="fas fa-times"></i></button>
            `;
            container.appendChild(card);
        });

        drawer.classList.add('active');
    },

    // Extract numerical value for spec analysis
    parseNumericValue: function(specStr) {
        if (!specStr || specStr === "N/A" || specStr === "--") return null;
        // Search for numbers (decimals allowed)
        const match = specStr.replace(/,/g, '').match(/(\d+(?:\.\d+)?)/);
        return match ? parseFloat(match[1]) : null;
    },

    showComparison: function() {
        if (this.list.length < 2) {
            alert("Please select at least 2 motorcycles to compare.");
            return;
        }

        const overlay = document.getElementById('compare-overlay');
        const table = document.getElementById('compare-table');
        
        // Reset HTML
        table.innerHTML = '';
        
        // 1. Header Row
        let headerRow = `<div class="comp-row">
            <div class="comp-cell label-cell">Machine Info</div>`;
        this.list.forEach(bike => {
            headerRow += `
                <div class="comp-cell header-cell">
                    <img src="${bike.image}" alt="${bike.model}">
                    <div class="comp-bike-make">${bike.make}</div>
                    <div class="comp-bike-name">${bike.model}</div>
                </div>
            `;
        });
        headerRow += `</div>`;
        table.innerHTML += headerRow;

        // Specs to compare: Label, Key, Type (high is better, low is better)
        const specKeys = [
            { label: "Class / Type", key: "type", custom: true },
            { label: "Power Output", key: "power", unit: "hp", highBetter: true },
            { label: "Engine Size", key: "displacement", unit: "cc", highBetter: true },
            { label: "Weight", key: "weight", unit: "kg", highBetter: false },
            { label: "Top Speed", key: "top_speed", unit: "mph", highBetter: true },
            { label: "Est. Price", key: "price", custom: true }
        ];

        // Parse numerical values to identify "winners"
        const specValues = {};
        specKeys.forEach(spec => {
            if (spec.custom) return;
            specValues[spec.key] = this.list.map(bike => {
                return this.parseNumericValue(bike[spec.key]);
            });
        });

        // Write row for each specification
        specKeys.forEach(spec => {
            let rowHtml = `<div class="comp-row spec-${spec.key}">
                <div class="comp-cell label-cell">${spec.label}</div>`;
            
            if (spec.custom) {
                // Just display string directly
                this.list.forEach(bike => {
                    rowHtml += `<div class="comp-cell comp-spec-value">${bike[spec.key]}</div>`;
                });
            } else {
                // Get list of numbers and determine winner
                const values = specValues[spec.key];
                const validValues = values.filter(v => v !== null);
                let winnerVal = null;
                
                if (validValues.length > 0) {
                    winnerVal = spec.highBetter ? Math.max(...validValues) : Math.min(...validValues);
                }

                this.list.forEach((bike, index) => {
                    const rawVal = bike[spec.key];
                    const numVal = values[index];
                    const isWinner = numVal !== null && numVal === winnerVal && validValues.length > 1;
                    
                    // Create progress fill bar width
                    let percentage = 0;
                    if (numVal !== null) {
                        const maxVal = Math.max(...validValues, 1);
                        percentage = (numVal / maxVal) * 100;
                    }

                    rowHtml += `
                        <div class="comp-cell">
                            <span class="comp-spec-value ${isWinner ? 'comp-winner' : ''}">
                                ${rawVal} ${isWinner ? '<i class="fas fa-crown" style="margin-left:5px; font-size:11px;"></i>' : ''}
                            </span>
                            <div class="comp-progress-bar">
                                <div class="comp-progress-fill" style="width: ${percentage}%"></div>
                            </div>
                        </div>
                    `;
                });
            }

            rowHtml += `</div>`;
            table.innerHTML += rowHtml;
        });

        overlay.classList.add('active');
    },

    closeComparison: function() {
        document.getElementById('compare-overlay').classList.remove('active');
    }
};

// --- APP CORE CONTROLLER ---
const App = {
    apiKey: localStorage.getItem('motoseek_api_key') || '',
    originalData: [], // full active dataset
    filteredData: [], // active filtered dataset
    activeTab: 'home',
    activeFilterType: 'all',
    activeFilterBrand: 'all',
    activeSort: 'name-asc',

    init: function() {
        this.updateApiStatus();
        
        // Search Listeners
        const searchInput = document.getElementById('hero-search');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') this.handleSearch();
            });
        }

        // Set default filter/sort listeners
        const brandSelect = document.getElementById('filter-brand');
        if (brandSelect) {
            brandSelect.addEventListener('change', (e) => {
                this.activeFilterBrand = e.target.value;
                this.applyFiltersAndSort();
            });
        }

        const sortSelect = document.getElementById('sort-by');
        if (sortSelect) {
            sortSelect.addEventListener('change', (e) => {
                this.activeSort = e.target.value;
                this.applyFiltersAndSort();
            });
        }

        // Add brand option elements dynamically to select
        this.populateBrandDropdown();

        // Default load Home tab
        this.loadTab('home');
    },

    populateBrandDropdown: function() {
        const brandSelect = document.getElementById('filter-brand');
        if (!brandSelect) return;
        
        // Unique brands in default DB plus standard giants
        const standardBrands = ["Aprilia", "BMW", "Ducati", "Harley-Davidson", "Honda", "Husqvarna", "Indian", "Kawasaki", "KTM", "MV Agusta", "Royal Enfield", "Suzuki", "Triumph", "Yamaha"];
        
        // Clear except first "All Brands"
        brandSelect.innerHTML = '<option value="all">All Brands</option>';
        
        standardBrands.forEach(brand => {
            const opt = document.createElement('option');
            opt.value = brand.toLowerCase();
            opt.innerText = brand;
            brandSelect.appendChild(opt);
        });
    },

    updateApiStatus: function() {
        const btn = document.getElementById('api-btn');
        const txt = document.getElementById('api-status-text');
        
        if (this.apiKey) {
            btn.classList.add('connected');
            txt.innerText = "Live API Mode";
        } else {
            btn.classList.remove('connected');
            txt.innerText = "Standard Wiki Mode";
        }
    },

    toggleSettings: function() {
        const el = document.getElementById('settings-modal');
        el.style.display = el.style.display === 'flex' ? 'none' : 'flex';
        document.getElementById('api-key-input').value = this.apiKey;
    },

    saveKey: function() {
        const key = document.getElementById('api-key-input').value.trim();
        if (key) {
            this.apiKey = key;
            localStorage.setItem('motoseek_api_key', key);
            alert("API-Ninjas key saved! Now connecting with global raw data pipelines.");
        } else {
            this.apiKey = '';
            localStorage.removeItem('motoseek_api_key');
            alert("API Key cleared. App switched back to keyless Standard Wiki Mode.");
        }
        this.updateApiStatus();
        this.toggleSettings();
        this.loadTab(this.activeTab); // reload
    },

    loadTab: async function(tab) {
        this.activeTab = tab;
        
        // Highlight active link
        const links = document.querySelectorAll('.nav-link');
        links.forEach(l => {
            if (l.innerText.toLowerCase() === tab) {
                l.classList.add('active');
            } else {
                l.classList.remove('active');
            }
        });

        const title = document.getElementById('grid-title');
        const sub = document.getElementById('grid-subtitle');
        const searchInput = document.getElementById('hero-search');
        
        if (searchInput) searchInput.value = ''; // clear search bar
        
        // Scroll if not home
        if (tab !== 'home') {
            document.getElementById('grid-section').scrollIntoView({behavior: 'smooth'});
        }

        // Reset Filter buttons in UI
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => {
            if (btn.dataset.type === 'all') btn.classList.add('active');
            else btn.classList.remove('active');
        });
        document.getElementById('filter-brand').value = 'all';
        document.getElementById('sort-by').value = 'name-asc';
        
        this.activeFilterType = 'all';
        this.activeFilterBrand = 'all';
        this.activeSort = 'name-asc';

        if (tab === 'home') {
            title.innerText = "Featured Machinery";
            sub.innerText = "Curated Precision & Performance";
            this.originalData = [...DEFAULT_DB];
            this.applyFiltersAndSort();
            this.loadHeroImage();
        } else if (tab === 'latest') {
            title.innerText = "Latest Innovations";
            sub.innerText = "State of the art models";
            await this.fetchCategoryBikes("latest");
        } else if (tab === 'popular') {
            title.innerText = "Popular Archives";
            sub.innerText = "Highly sought speed machines";
            await this.fetchCategoryBikes("popular");
        }
    },

    // Category loading using live service (Wikipedia or API-Ninjas)
    fetchCategoryBikes: async function(category) {
        this.showLoader(true);
        
        const latestQueries = ["Ducati Panigale V4", "BMW M1000RR", "Kawasaki Ninja H2R", "Yamaha YZF-R1M", "KTM 1390 Super Duke R", "Honda CBR1000RR-R"];
        const popularQueries = ["Harley-Davidson Sportster", "Triumph Bonneville T120", "Suzuki Hayabusa", "Yamaha MT-09", "Ducati Monster", "Honda Gold Wing"];
        
        const queries = category === "latest" ? latestQueries : popularQueries;
        
        try {
            if (this.apiKey) {
                // Fetch using API Ninjas
                const promises = queries.map(q => NinjasService.fetchBikes(q, this.apiKey));
                const results = await Promise.all(promises);
                this.originalData = results.flat().slice(0, 12);
            } else {
                // Fetch using Wikipedia (Keyless)
                const promises = queries.map(q => WikiService.searchBikes(q));
                const results = await Promise.all(promises);
                // Extract first match of each search
                this.originalData = results.map(res => res[0]).filter(b => b !== undefined && b !== null);
            }
            
            // If empty (e.g. rate limit/network error), fallback to default database subsets
            if (this.originalData.length === 0) {
                if (category === "latest") {
                    this.originalData = DEFAULT_DB.filter(b => ["Ducati", "BMW", "Yamaha", "Honda"].includes(b.make));
                } else {
                    this.originalData = DEFAULT_DB.filter(b => ["Kawasaki", "Suzuki", "KTM", "Triumph"].includes(b.make));
                }
            }

            this.applyFiltersAndSort();
        } catch(err) {
            console.error(err);
            // Fallback
            this.originalData = [...DEFAULT_DB];
            this.applyFiltersAndSort();
        }
        this.showLoader(false);
    },

    handleSearch: async function() {
        const query = document.getElementById('hero-search').value.trim();
        if (!query) return;

        document.getElementById('grid-section').scrollIntoView({behavior: 'smooth'});
        document.getElementById('grid-title').innerText = `Search: ${query}`;
        document.getElementById('grid-subtitle').innerText = "Live Global Pipeline Results";
        
        this.showLoader(true);
        try {
            if (this.apiKey) {
                // 1. API-Ninjas Search
                const ninjaData = await NinjasService.fetchBikes(query, this.apiKey);
                this.originalData = ninjaData;
            } else {
                // 2. Wikipedia Keyless Search
                const wikiData = await WikiService.searchBikes(query);
                this.originalData = wikiData;
            }

            if (this.originalData.length === 0) {
                // Try fuzzy local search inside DEFAULT_DB as fallback
                this.originalData = DEFAULT_DB.filter(b => 
                    b.make.toLowerCase().includes(query.toLowerCase()) || 
                    b.model.toLowerCase().includes(query.toLowerCase())
                );
            }

            this.applyFiltersAndSort();
        } catch (err) {
            console.error("Search failed", err);
            // Fallback
            this.originalData = DEFAULT_DB.filter(b => 
                b.make.toLowerCase().includes(query.toLowerCase()) || 
                b.model.toLowerCase().includes(query.toLowerCase())
            );
            this.applyFiltersAndSort();
        }
        this.showLoader(false);
    },

    // --- FILTER & SORT ENGINE ---
    setFilterType: function(type, element) {
        this.activeFilterType = type;
        
        // Highlight active filter tab
        const filterBtns = document.querySelectorAll('.filter-btn');
        filterBtns.forEach(btn => btn.classList.remove('active'));
        element.classList.add('active');

        this.applyFiltersAndSort();
    },

    applyFiltersAndSort: function() {
        let data = [...this.originalData];

        // 1. Apply Type Filter
        if (this.activeFilterType !== 'all') {
            data = data.filter(bike => bike.type.toLowerCase() === this.activeFilterType.toLowerCase());
        }

        // 2. Apply Brand Filter
        if (this.activeFilterBrand !== 'all') {
            data = data.filter(bike => bike.make.toLowerCase() === this.activeFilterBrand.toLowerCase());
        }

        // 3. Apply Sorting
        data.sort((a, b) => {
            const valA = CompareService.parseNumericValue(a[this.activeSort.split('-')[0]]);
            const valB = CompareService.parseNumericValue(b[this.activeSort.split('-')[0]]);
            
            // Name Sort (alphabetical)
            if (this.activeSort === 'name-asc') {
                return (a.make + ' ' + a.model).localeCompare(b.make + ' ' + b.model);
            } else if (this.activeSort === 'name-desc') {
                return (b.make + ' ' + b.model).localeCompare(a.make + ' ' + a.model);
            }

            // Power Sort
            if (this.activeSort === 'power-desc') {
                return (valB || 0) - (valA || 0);
            } else if (this.activeSort === 'power-asc') {
                return (valA || 0) - (valB || 0);
            }

            // Displacement (Engine cc) Sort
            if (this.activeSort === 'displacement-desc') {
                return (valB || 0) - (valA || 0);
            } else if (this.activeSort === 'displacement-asc') {
                return (valA || 0) - (valB || 0);
            }

            // Weight Sort (lower is lighter)
            if (this.activeSort === 'weight-asc') {
                return (valA || 999) - (valB || 999);
            } else if (this.activeSort === 'weight-desc') {
                return (valB || 0) - (valA || 0);
            }

            return 0;
        });

        this.filteredData = data;
        this.renderGrid(this.filteredData);
    },

    // --- RENDERING ---
    renderGrid: function(data) {
        const grid = document.getElementById('main-grid');
        grid.innerHTML = '';

        if (data.length === 0) {
            grid.innerHTML = `
                <div style="grid-column: 1/-1; text-align:center; padding: 80px 20px; color: var(--text-muted);">
                    <i class="fas fa-motorcycle fa-3x" style="margin-bottom: 20px; color: rgba(255,255,255,0.05);"></i>
                    <p style="font-size: 16px;">No machinery found matching the filter options.</p>
                </div>`;
            return;
        }

        data.forEach((bike, index) => {
            // Check if bike is already in comparison drawer
            const isComparing = CompareService.list.some(b => b.model === bike.model && b.make === bike.make);
            
            const card = document.createElement('div');
            card.className = `bike-card ${isComparing ? 'comparing' : ''}`;
            
            card.innerHTML = `
                <!-- Compare Toggle Checkbox -->
                <label class="compare-checkbox-container" onclick="event.stopPropagation();">
                    <input type="checkbox" class="compare-checkbox" ${isComparing ? 'checked' : ''} 
                        onchange="App.handleCompareToggle(${index}, this.closest('.bike-card'))">
                    <i class="fas fa-check"></i>
                </label>
                
                <div class="card-img-container" onclick="App.openModal(${index})">
                    <span class="card-badge">${bike.type}</span>
                    <img src="${bike.image}" class="card-img loaded" alt="${bike.model}" onerror="this.src='https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=600'">
                </div>
                
                <div class="card-info" onclick="App.openModal(${index})">
                    <span class="card-brand">${bike.make}</span>
                    <h3 class="card-title" title="${bike.model}">${bike.model}</h3>
                    
                    <div class="card-specs">
                        <div class="spec-item">
                            <div class="spec-icon"><i class="fas fa-bolt"></i></div>
                            <div class="spec-details">
                                <span class="spec-label">Power</span>
                                <span class="spec-val">${bike.power}</span>
                            </div>
                        </div>
                        <div class="spec-item">
                            <div class="spec-icon"><i class="fas fa-cogs"></i></div>
                            <div class="spec-details">
                                <span class="spec-label">Engine</span>
                                <span class="spec-val">${bike.displacement}</span>
                            </div>
                        </div>
                        <div class="spec-item">
                            <div class="spec-icon"><i class="fas fa-weight-hanging"></i></div>
                            <div class="spec-details">
                                <span class="spec-label">Weight</span>
                                <span class="spec-val">${bike.weight}</span>
                            </div>
                        </div>
                        <div class="spec-item">
                            <div class="spec-icon"><i class="fas fa-tachometer-alt"></i></div>
                            <div class="spec-details">
                                <span class="spec-label">Speed</span>
                                <span class="spec-val">${bike.top_speed}</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="price-tag">
                        <span class="price">${bike.price}</span>
                        <button class="view-btn">DETAILS</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });
    },

    handleCompareToggle: function(index, cardElement) {
        const bike = this.filteredData[index];
        CompareService.toggle(bike, cardElement);
    },

    showLoader: function(show) {
        const loader = document.getElementById('loader');
        if (loader) loader.style.display = show ? 'block' : 'none';
    },

    loadHeroImage: async function() {
        const img = document.getElementById('hero-img-el');
        if (!img) return;
        
        img.classList.remove('loaded');
        // Preload a super clean Ducati image for the hero section
        img.src = "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=1200&auto=format&fit=crop";
        img.onload = () => img.classList.add('loaded');
    },

    // --- MODAL ---
    openModal: function(index) {
        const bike = this.filteredData[index];
        
        document.getElementById('m-image').src = bike.image;
        document.getElementById('m-image').onload = function() {
            this.classList.add('loaded');
        };
        
        document.getElementById('m-brand').innerText = bike.make;
        document.getElementById('m-title').innerText = bike.model;
        
        // Year badge
        let yearBadge = document.getElementById('m-year-badge');
        if (!yearBadge) {
            yearBadge = document.createElement('span');
            yearBadge.id = 'm-year-badge';
            yearBadge.className = 'modal-year-badge';
            document.getElementById('m-title').parentNode.insertBefore(yearBadge, document.getElementById('m-price'));
        }
        yearBadge.innerText = `Model Year: ${bike.year}`;
        
        document.getElementById('m-price').innerText = bike.price;
        document.getElementById('m-desc').innerText = bike.description;
        
        document.getElementById('m-engine').innerText = bike.displacement;
        document.getElementById('m-power').innerText = bike.power;
        document.getElementById('m-weight').innerText = bike.weight;
        document.getElementById('m-speed').innerText = bike.top_speed;

        // Modal Action buttons (Wikipedia reference)
        let actionsContainer = document.querySelector('.modal-actions');
        if (!actionsContainer) {
            actionsContainer = document.createElement('div');
            actionsContainer.className = 'modal-actions';
            document.querySelector('.modal-right').appendChild(actionsContainer);
        }
        
        actionsContainer.innerHTML = `
            <a href="${bike.wikiUrl}" target="_blank" class="compare-action-btn secondary" style="text-decoration:none; display:inline-flex; align-items:center; gap:8px;">
                <i class="fab fa-wikipedia-w"></i> View Wiki
            </a>
            <button class="compare-action-btn primary" onclick="App.closeModal(); App.triggerModalCompare('${bike.make}', '${bike.model}')">
                <i class="fas fa-plus"></i> Compare
            </button>
        `;

        document.getElementById('modal').classList.add('active');
    },

    triggerModalCompare: function(make, model) {
        // Find bike object in filteredData
        const bike = this.filteredData.find(b => b.make === make && b.model === model);
        if (!bike) return;

        // Toggle comparison state
        const cards = document.querySelectorAll('.bike-card');
        let cardEl = null;
        cards.forEach(card => {
            const title = card.querySelector('.card-title').innerText;
            const brand = card.querySelector('.card-brand').innerText;
            if (title === model && brand === make) {
                cardEl = card;
                const cb = card.querySelector('.compare-checkbox');
                if (cb) cb.checked = !cb.checked;
            }
        });

        CompareService.toggle(bike, cardEl);
    },

    closeModal: function() {
        document.getElementById('modal').classList.remove('active');
        document.getElementById('m-image').classList.remove('loaded');
    }
};

// Close modal on click outside
document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') App.closeModal();
});

// Initialize App on DOM load
window.addEventListener('DOMContentLoaded', () => {
    App.init();
});