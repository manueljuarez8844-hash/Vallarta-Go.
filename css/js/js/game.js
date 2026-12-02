class GameManager {
    constructor() {
        this.discoveredPlaces = new Set();
        this.xp = 0;
        this.level = 1;
        this.unlockedCategories = new Set(['COMÚN']);
        this.settings = {
            soundEnabled: true,
            locationEnabled: true,
            tipsEnabled: true
        };
        this.loadProgress();
    }
    
    saveProgress() {
        const data = {
            discoveredPlaces: Array.from(this.discoveredPlaces),
            xp: this.xp,
            level: this.level,
            unlockedCategories: Array.from(this.unlockedCategories),
            settings: this.settings
        };
        localStorage.setItem('vallartaGoProgress', JSON.stringify(data));
    }
    
    loadProgress() {
        const saved = localStorage.getItem('vallartaGoProgress');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                this.discoveredPlaces = new Set(data.discoveredPlaces || []);
                this.xp = data.xp || 0;
                this.level = data.level || 1;
                this.unlockedCategories = new Set(data.unlockedCategories || ['COMÚN']);
                this.settings = data.settings || this.settings;
            } catch (e) {
                console.error('Error cargando progreso:', e);
            }
        }
    }
    
    getDiscoveryDates() {
        const dates = localStorage.getItem('vallartaGoDates');
        return dates ? JSON.parse(dates) : {};
    }
    
    saveDiscoveryDate(placeId) {
        const dates = this.getDiscoveryDates();
        dates[placeId] = new Date().toISOString();
        localStorage.setItem('vallartaGoDates', JSON.stringify(dates));
    }
    
    discoverPlace(placeId) {
        if (this.discoveredPlaces.has(placeId)) {
            return { success: false, reason: 'already_discovered' };
        }
        
        const place = PLACES_DATA[placeId];
        if (!place) {
            return { success: false, reason: 'not_found' };
        }
        
        if (!this.unlockedCategories.has(place.category)) {
            return { success: false, reason: 'category_locked' };
        }
        
        this.discoveredPlaces.add(placeId);
        this.saveDiscoveryDate(placeId);
        
        const xpGained = place.xp;
        this.addXP(xpGained);
        
        this.checkCategoryUnlocks();
        this.saveProgress();
        
        return { 
            success: true, 
            xpGained,
            place
        };
    }
    
    addXP(amount) {
        this.xp += amount;
        const newLevel = Math.floor(this.xp / GAME_CONFIG.xpPerLevel) + 1;
        if (newLevel > this.level) {
            this.level = newLevel;
        }
        this.saveProgress();
    }
    
    getXPProgress() {
        const currentLevelXP = (this.level - 1) * GAME_CONFIG.xpPerLevel;
        const nextLevelXP = this.level * GAME_CONFIG.xpPerLevel;
        const progress = this.xp - currentLevelXP;
        const needed = nextLevelXP - currentLevelXP;
        
        return {
            current: progress,
            needed: needed,
            percentage: (progress / needed) * 100
        };
    }
    
    checkCategoryUnlocks() {
        const totalDiscovered = this.discoveredPlaces.size;
        
        Object.values(CATEGORIES).forEach(category => {
            if (!this.unlockedCategories.has(category.id)) {
                if (totalDiscovered >= category.unlockRequirement) {
                    this.unlockedCategories.add(category.id);
                    category.unlocked = true;
                }
            }
        });
    }
    
    isDiscovered(placeId) {
        return this.discoveredPlaces.has(placeId);
    }
    
    isCategoryUnlocked(categoryId) {
        return this.unlockedCategories.has(categoryId);
    }
    
    getDiscoveredPlaces() {
        return Array.from(this.discoveredPlaces).map(id => PLACES_DATA[id]).filter(Boolean);
    }
    
    getPendingPlaces() {
        return Object.values(PLACES_DATA).filter(
            place => !this.discoveredPlaces.has(place.id) && 
                     this.unlockedCategories.has(place.category)
        );
    }
    
    getStats() {
        return {
            discovered: this.discoveredPlaces.size,
            total: Object.keys(PLACES_DATA).length,
            xp: this.xp,
            level: this.level,
            categoriesUnlocked: this.unlockedCategories.size
        };
    }
    
    resetProgress() {
        this.discoveredPlaces.clear();
        this.xp = 0;
        this.level = 1;
        this.unlockedCategories = new Set(['COMÚN']);
        localStorage.removeItem('vallartaGoProgress');
        localStorage.removeItem('vallartaGoDates');
        this.saveProgress();
    }
}

const gameManager = new GameManager();
