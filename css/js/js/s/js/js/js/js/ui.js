class UIManager {
    constructor() {
        this.currentScreen = 'splash';
    }
    
    switchScreen(screenId) {
        document.querySelectorAll('.screen').forEach(screen => {
            screen.classList.remove('active');
        });
        
        const screen = document.getElementById(screenId + 'Screen');
        if (screen) {
            screen.classList.add('active');
            this.currentScreen = screenId;
        }
    }
    
    showToast(message, duration = 3000) {
        const toast = document.getElementById('toast');
        toast.textContent = message;
        toast.classList.remove('hidden');
        
        setTimeout(() => {
            toast.classList.add('hidden');
        }, duration);
    }
    
    showDiscoveryScreen(place, xpGained) {
        document.getElementById('discoveryImage').src = place.image;
        document.getElementById('discoveryName').textContent = place.name;
        
        const categoryBadge = document.getElementById('discoveryCategory');
        categoryBadge.textContent = place.category;
        categoryBadge.className = 'category-badge category-' + CATEGORIES[place.category].id.toLowerCase().replace(' ', '-');
        
        document.getElementById('xpAmount').textContent = xpGained;
        
        this.switchScreen('discovery');
    }
    
    showInfoScreen(place) {
        document.getElementById('infoName').textContent = place.name;
        document.getElementById('infoImage').src = place.image;
        
        const categoryBadge = document.getElementById('infoCategory');
        categoryBadge.textContent = place.category;
        categoryBadge.className = 'category-badge category-' + CATEGORIES[place.category].id.toLowerCase().replace(' ', '-');
        
        document.getElementById('infoDescription').textContent = place.description;
        document.getElementById('infoImportance').textContent = place.importance;
        document.getElementById('infoLocation').textContent = place.location;
        
        const factsList = document.getElementById('infoFacts');
        factsList.innerHTML = '';
        place.facts.forEach(fact => {
            const li = document.createElement('li');
            li.textContent = fact;
            factsList.appendChild(li);
        });
        
        this.createInfoMap(place);
        
        this.switchScreen('info');
    }
    
    createInfoMap(place) {
        const mapContainer = document.getElementById('infoMap');
        mapContainer.innerHTML = '';
        
        setTimeout(() => {
            const infoMap = L.map(mapContainer, {
                zoomControl: false,
                attributionControl: false,
                dragging: false
            }).setView(place.coords, 17);
            
            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                maxZoom: 19
            }).addTo(infoMap);
            
            L.marker(place.coords).addTo(infoMap);
            
            setTimeout(() => infoMap.invalidateSize(), 100);
        }, 100);
    }
    
    showCollectionScreen(filter = 'all') {
        const grid = document.getElementById('collectionGrid');
        grid.innerHTML = '';
        
        let places = Object.values(PLACES_DATA);
        
        if (filter === 'discovered') {
            places = places.filter(p => gameManager.isDiscovered(p.id));
        } else if (filter === 'pending') {
            places = places.filter(p => !gameManager.isDiscovered(p.id) && 
                                         gameManager.isCategoryUnlocked(p.category));
        }
        
        places.forEach(place => {
            const isDiscovered = gameManager.isDiscovered(place.id);
            const item = document.createElement('div');
            item.className = 'collection-item' + (isDiscovered ? '' : ' locked');
            
            item.innerHTML = `
                <img src="${isDiscovered ? place.image : ''}" alt="${place.name}">
                <h4>${place.name}</h4>
                <span class="category-badge category-${CATEGORIES[place.category].id.toLowerCase().replace(' ', '-')}">${place.category}</span>
            `;
            
            if (isDiscovered) {
                item.addEventListener('click', () => {
                    this.showInfoScreen(place);
                });
            }
            
            grid.appendChild(item);
        });
        
        this.switchScreen('collection');
    }
    
    showProfileScreen() {
        const stats = gameManager.getStats();
        const progress = gameManager.getXPProgress();
        
        document.getElementById('totalDiscovered').textContent = stats.discovered;
        document.getElementById('totalXP').textContent = stats.xp;
        document.getElementById('playerLevel').textContent = stats.level;
        
        document.getElementById('xpProgressBar').style.width = progress.percentage + '%';
        document.getElementById('xpProgressText').textContent = 
            `${progress.current} / ${progress.needed} XP para siguiente nivel`;
        
        this.switchScreen('profile');
    }
    
    showSettingsScreen() {
        document.getElementById('soundToggle').checked = gameManager.settings.soundEnabled;
        document.getElementById('locationToggle').checked = gameManager.settings.locationEnabled;
        document.getElementById('tipsToggle').checked = gameManager.settings.tipsEnabled;
        
        this.switchScreen('settings');
    }
}

const uiManager = new UIManager();

function showToast(message, duration) {
    uiManager.showToast(message, duration);
}
