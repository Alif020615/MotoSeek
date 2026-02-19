const MOCK_DB = [
    { make: "Ducati", model: "Panigale V4 R", year: "2023", price: "RM 245,900", type: "Superbike", displacement: "998 cc", power: "218 hp", weight: "172 kg", top_speed: "186+ mph", tag: "latest" },
    { make: "Kawasaki", model: "Ninja H2", year: "2022", price: "RM 155,000", type: "Hypersport", displacement: "998 cc", power: "228 hp", weight: "238 kg", top_speed: "200+ mph", tag: "popular" },
    { make: "BMW", model: "S 1000 RR", year: "2023", price: "RM 108,500", type: "Superbike", displacement: "999 cc", power: "205 hp", weight: "197 kg", top_speed: "188 mph", tag: "latest" },
    { make: "Yamaha", model: "YZF-R1M", year: "2023", price: "RM 139,888", type: "Superbike", displacement: "998 cc", power: "197 hp", weight: "202 kg", top_speed: "186 mph", tag: "popular" },
    { make: "Suzuki", model: "Hayabusa", year: "2022", price: "RM 111,200", type: "Hypersport", displacement: "1340 cc", power: "187 hp", weight: "264 kg", top_speed: "186 mph", tag: "popular" },
    { make: "KTM", model: "1290 Super Duke R", year: "2023", price: "RM 123,500", type: "Naked", displacement: "1301 cc", power: "180 hp", weight: "189 kg", top_speed: "180 mph", tag: "latest" }
];

const App = {
    apiKey: localStorage.getItem('motoseek_api_key') || '',
    currentData: [],

    init: function() {
        this.updateApiStatus();
        this.loadHeroImage();
        // Default load
        this.loadTab('home');

        // Search Listeners
        const searchInput = document.getElementById('hero-search');
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if(e.key === 'Enter') this.handleSearch();
            });
        }
    },

    updateApiStatus: function() {
        const btn = document.getElementById('api-btn');
        const txt = document.getElementById('api-status-text');
        if(this.apiKey) {
            btn.classList.add('connected');
            txt.innerText = "Live Data Active";
        } else {
            btn.classList.remove('connected');
            txt.innerText = "Demo Mode";
        }
    },

    toggleSettings: function() {
        const el = document.getElementById('settings-modal');
        el.style.display = el.style.display === 'flex' ? 'none' : 'flex';
        document.getElementById('api-key-input').value = this.apiKey;
    },

    saveKey: function() {
        const key = document.getElementById('api-key-input').value.trim();
        if(key) {
            this.apiKey = key;
            localStorage.setItem('motoseek_api_key', key);
            alert("API Key Saved! You are now connected to the global database.");
        } else {
            this.apiKey = '';
            localStorage.removeItem('motoseek_api_key');
        }
        this.updateApiStatus();
        this.toggleSettings();
    },

    loadTab: function(tab) {
        const title = document.getElementById('grid-title');
        const sub = document.getElementById('grid-subtitle');
        
        // Scroll if not home
        if(tab !== 'home') {
            document.getElementById('grid-section').scrollIntoView({behavior: 'smooth'});
        }

        if (tab === 'home') {
            // Show mix
            this.renderGrid(MOCK_DB); 
        } else if (tab === 'latest') {
            title.innerText = "Latest Models (2023-2024)";
            sub.innerText = "Fresh from the Factory";
            this.fetchLatest();
        } else if (tab === 'popular') {
            title.innerText = "Community Favorites";
            sub.innerText = "Most Searched";
            this.fetchPopular();
        }
    },

    // --- DATA FETCHING ---

    fetchLatest: async function() {
        if(!this.apiKey) {
            // Fallback to Mock
            this.renderGrid(MOCK_DB.filter(b => b.tag === 'latest'));
            return;
        }

        this.showLoader(true);
        try {
            // API-Ninjas doesn't have a "latest" endpoint per se, so we fetch by year
            const res = await fetch(`https://api.api-ninjas.com/v1/motorcycles?year=2023&limit=20`, {
                headers: { 'X-Api-Key': this.apiKey }
            });
            const data = await res.json();
            this.renderGrid(data);
        } catch(err) {
            console.error(err);
            alert("Failed to fetch Live Data. Check API Key.");
            this.renderGrid(MOCK_DB.filter(b => b.tag === 'latest'));
        }
        this.showLoader(false);
    },

    fetchPopular: async function() {
        if(!this.apiKey) {
            this.renderGrid(MOCK_DB.filter(b => b.tag === 'popular'));
            return;
        }

        this.showLoader(true);
        // Simulate "Popular" by fetching specific popular makes
        const popularMakes = ['Ducati', 'Kawasaki', 'Yamaha'];
        const randomMake = popularMakes[Math.floor(Math.random() * popularMakes.length)];
        
        try {
            const res = await fetch(`https://api.api-ninjas.com/v1/motorcycles?make=${randomMake}&limit=20`, {
                headers: { 'X-Api-Key': this.apiKey }
            });
            const data = await res.json();
            this.renderGrid(data);
        } catch(err) {
            this.renderGrid(MOCK_DB.filter(b => b.tag === 'popular'));
        }
        this.showLoader(false);
    },

    handleSearch: async function() {
        const query = document.getElementById('hero-search').value;
        if(!query) return;

        document.getElementById('grid-section').scrollIntoView({behavior:'smooth'});
        document.getElementById('grid-title').innerText = `Results for "${query}"`;
        
        if(!this.apiKey) {
            // Demo Search
            const filtered = MOCK_DB.filter(b => 
                b.make.toLowerCase().includes(query.toLowerCase()) || 
                b.model.toLowerCase().includes(query.toLowerCase())
            );
            this.renderGrid(filtered);
            return;
        }

        this.showLoader(true);
        try {
            // Heuristic: Try to split "Make Model"
            // If single word, assume Make. If multiple, try Make + Model
            let url = `https://api.api-ninjas.com/v1/motorcycles?make=${query}`;
            
            const parts = query.split(' ');
            if(parts.length > 1) {
                    url = `https://api.api-ninjas.com/v1/motorcycles?make=${parts[0]}&model=${parts.slice(1).join(' ')}`;
            }

            const res = await fetch(url, { headers: { 'X-Api-Key': this.apiKey } });
            const data = await res.json();
            
            if(data.length === 0) {
                // Retry as model only
                const res2 = await fetch(`https://api.api-ninjas.com/v1/motorcycles?model=${query}`, { headers: { 'X-Api-Key': this.apiKey } });
                const data2 = await res2.json();
                this.renderGrid(data2);
            } else {
                this.renderGrid(data);
            }

        } catch(err) {
            alert("Search Error.");
        }
        this.showLoader(false);
    },

    // --- RENDERING ---

    renderGrid: function(data) {
        const grid = document.getElementById('main-grid');
        grid.innerHTML = '';
        this.currentData = data; // Store for modal access

        if(data.length === 0) {
            grid.innerHTML = '<div style="grid-column: 1/-1; text-align:center; padding: 50px; color: #666;">No machines found in the archives.</div>';
            return;
        }

        data.forEach((bike, index) => {
            // Normalization between Mock & API Data
            const make = bike.make || "Unknown";
            const model = bike.model || "Unknown";
            const type = bike.type || "Cruiser"; 
            const power = bike.power || bike.power_hp || "N/A";
            const engine = bike.displacement || bike.engine || "N/A";
            const price = bike.price || "Check Dealer"; 

            const card = document.createElement('div');
            card.className = 'bike-card';
            card.onclick = () => this.openModal(index);
            
            card.innerHTML = `
                <div class="card-img-container loading">
                    <span class="card-badge">${type}</span>
                    <img data-query="${make} ${model} motorcycle" class="card-img lazy-wiki" alt="${model}">
                </div>
                <div class="card-info">
                    <span class="card-brand">${make}</span>
                    <h3 class="card-title">${model}</h3>
                    <div class="card-specs">
                        <div class="spec-item">
                            <span class="spec-label">Power</span>
                            <span class="spec-val">${String(power).substring(0,6)}</span>
                        </div>
                        <div class="spec-item">
                            <span class="spec-label">Engine</span>
                            <span class="spec-val">${engine}</span>
                        </div>
                    </div>
                    <div class="price-tag">
                        <span class="price">${price}</span>
                        <button class="view-btn">DETAILS</button>
                    </div>
                </div>
            `;
            grid.appendChild(card);
        });

        this.processLazyImages();
    },

    showLoader: function(show) {
        document.getElementById('loader').style.display = show ? 'block' : 'none';
    },

    // --- IMAGES (WIKIPEDIA) ---
    fetchWikiImage: async function(query) {
        try {
            const endpoint = `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(query)}&gsrlimit=1&prop=pageimages&pithumbsize=600&origin=*&format=json`;
            const req = await fetch(endpoint);
            const data = await req.json();
            const pages = data.query.pages;
            const pageId = Object.keys(pages)[0];
            return pages[pageId].thumbnail.source;
        } catch (e) {
            return 'https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=1000&auto=format&fit=crop';
        }
    },

    processLazyImages: async function() {
        const images = document.querySelectorAll('img.lazy-wiki:not(.loaded)');
        for (let img of images) {
            const query = img.dataset.query;
            try {
                const src = await this.fetchWikiImage(query);
                img.src = src;
                img.onload = () => {
                    img.classList.add('loaded');
                    img.closest('.card-img-container').classList.remove('loading');
                };
            } catch (err) {}
        }
    },

    loadHeroImage: async function() {
        const img = document.getElementById('hero-img-el');
        const src = await this.fetchWikiImage("Ducati Panigale V4");
        img.src = src;
        img.onload = () => img.classList.add('loaded');
    },

    // --- MODAL ---
    openModal: function(index) {
        const bike = this.currentData[index];
        const make = bike.make || "Unknown";
        const model = bike.model || "Unknown";

        // Reuse image from card if loaded
        const cardImg = document.querySelectorAll('.bike-card .card-img')[index];
        document.getElementById('m-image').src = cardImg.src;

        document.getElementById('m-brand').innerText = make;
        document.getElementById('m-title').innerText = model;
        document.getElementById('m-price').innerText = bike.price || "Contact Dealer";
        document.getElementById('m-desc').innerText = `The ${model} is a ${bike.year || ''} machine from ${make}. It features a ${bike.displacement || ''} engine.`;
        
        document.getElementById('m-engine').innerText = bike.displacement || "N/A";
        document.getElementById('m-power').innerText = bike.power || "N/A";
        document.getElementById('m-weight').innerText = bike.weight || "N/A";
        document.getElementById('m-speed').innerText = bike.top_speed || "N/A";

        document.getElementById('modal').classList.add('active');
    },

    closeModal: function() {
        document.getElementById('modal').classList.remove('active');
    }
};

// Close modal on click outside
document.getElementById('modal').addEventListener('click', (e) => {
    if (e.target.id === 'modal') app.closeModal();
});

// Initialize App
const app = Object.create(App);
app.init();