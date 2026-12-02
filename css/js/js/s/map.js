class MapManager {
    constructor() {
        this.map = null;
        this.markers = {};
        this.playerMarker = null;
        this.selectedMarker = null;
        this.userLocation = null;
    }
    
    init() {
        this.map = L.map('map', {
            zoomControl: false,
            attributionControl: false
        }).setView(GAME_CONFIG.mapCenter, GAME_CONFIG.mapZoom);
        
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            maxZoom: 19,
            attribution: '© OpenStreetMap'
        }).addTo(this.map);
        
        L.control.zoom({
            position: 'topleft'
        }).addTo(this.map);
        
        this.createMarkers();
        
        this.map.on('click', () => {
            this.deselectMarker();
        });
    }
    
    createMarkers() {
        Object.values(PLACES_DATA).forEach(place => {
            const isDiscovered = gameManager.isDiscovered(place.id);
            const isUnlocked = gameManager.isCategoryUnlocked(place.category);
            
            const icon = L.divIcon({
                className: 'custom-marker',
                html: `
                    <div class="marker-icon ${isDiscovered ? 'marker-discovered' : ''} ${!isUnlocked ? 'marker-locked' : ''}">
                        <span>${place.icon}</span>
                    </div>
                `,
                iconSize: [40, 40],
                iconAnchor: [20, 40]
            });
            
            const marker = L.marker(place.coords, { icon })
                .addTo(this.map)
                .bindTooltip(place.name, {
                    permanent: false,
                    direction: 'top',
                    offset: [0, -45]
                });
            
            marker.on('click', () => {
                this.selectMarker(place.id);
            });
            
            this.markers[place.id] = marker;
        });
    }
    
    selectMarker(placeId) {
        const place = PLACES_DATA[placeId];
        if (!place) return;
        
        this.selectedMarker = placeId;
        
        document.getElementById('markerName').textContent = place.name;
        document.getElementById('markerCategory').textContent = place.category;
        document.getElementById('markerInfo').classList.remove('hidden');
        
        soundManager.playSelect();
    }
    
    deselectMarker() {
        this.selectedMarker = null;
        document.getElementById('markerInfo').classList.add('hidden');
    }
    
    updatePlayerLocation(coords) {
        this.userLocation = coords;
        
        if (!this.playerMarker) {
            const playerIcon = L.divIcon({
                className: 'player-marker',
                html: '<div class="player-dot"></div>',
                iconSize: [20, 20],
                iconAnchor: [10, 10]
            });
            
            this.playerMarker = L.marker(coords, { icon: playerIcon })
                .addTo(this.map)
                .setZIndexOffset(1000);
        } else {
            this.playerMarker.setLatLng(coords);
        }
    }
    
    centerOnUser() {
        if (this.userLocation) {
            this.map.setView(this.userLocation, 16, { animate: true });
        }
    }
    
    updateMarkerAppearance(placeId) {
        const marker = this.markers[placeId];
        const place = PLACES_DATA[placeId];
        
        if (!marker || !place) return;
        
        const isDiscovered = gameManager.isDiscovered(placeId);
        
        const icon = L.divIcon({
            className: 'custom-marker',
            html: `
                <div class="marker-icon ${isDiscovered ? 'marker-discovered' : ''}">
                    <span>${place.icon}</span>
                </div>
            `,
            iconSize: [40, 40],
            iconAnchor: [20, 40]
        });
        
        marker.setIcon(icon);
    }
}

const mapManager = new MapManager();
