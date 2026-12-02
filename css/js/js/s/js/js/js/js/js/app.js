class VallartaGoApp {
    constructor() {
        this.initialized = false;
    }
    
    async init() {
        try {
            console.log('Iniciando Vallarta GO...');
            
            mapManager.init();
            
            const modelLoaded = await cameraManager.loadModel();
            if (!modelLoaded) {
                console.warn('Modelo de reconocimiento no disponible');
            }
            
            await geolocationManager.init();
            
            this.setupEventListeners();
            this.applySettings();
            
            setTimeout(() => {
                uiManager.switchScreen('main');
                this.initialized = true;
                console.log('Vallarta GO listo');
            }, 1000);
            
        } catch (error) {
            console.error('Error al iniciar la aplicación:', error);
            showToast('Error al iniciar la aplicación. Recarga la página.');
        }
    }
    
    setupEventListeners() {
        document.getElementById('btnLocation').addEventListener('click', () => {
            soundManager.playSelect();
            geolocationManager.centerOnUser();
        });
        
        document.getElementById('btnMenu').addEventListener('click', () => {
            soundManager.playMenu();
            document.getElementById('menuOverlay').classList.remove('hidden');
        });
        
        document.getElementById('btnCloseMenu').addEventListener('click', () => {
            document.getElementById('menuOverlay').classList.add('hidden');
        });
        
        document.getElementById('menuOverlay').addEventListener('click', (e) => {
            if (e.target.id === 'menuOverlay') {
                document.getElementById('menuOverlay').classList.add('hidden');
            }
        });
        
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('click', (e) => {
                const screen = e.currentTarget.dataset.screen;
                document.getElementById('menuOverlay').classList.add('hidden');
                this.handleMenuNavigation(screen);
            });
        });
        
        document.getElementById('btnScan').addEventListener('click', () => {
            this.startScanning();
        });
        
        document.getElementById('btnStopScan').addEventListener('click', () => {
            this.stopScanning();
        });
        
        document.getElementById('btnSwitchCamera').addEventListener('click', () => {
            cameraManager.switchCamera();
        });
        
        document.getElementById('btnViewDetails').addEventListener('click', () => {
            const place = PLACES_DATA[cameraManager.currentTarget];
            if (place) {
                uiManager.showInfoScreen(place);
            }
        });
        
        document.getElementById('btnBackToMap').addEventListener('click', () => {
            uiManager.switchScreen('main');
        });
        
        document.getElementById('btnBackFromInfo').addEventListener('click', () => {
            uiManager.switchScreen('main');
        });
        
        document.querySelectorAll('.back-btn[data-back]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.currentTarget.dataset.back;
                uiManager.switchScreen(target);
            });
        });
        
        document.getElementById('soundToggle').addEventListener('change', (e) => {
            gameManager.settings.soundEnabled = e.target.checked;
            soundManager.setEnabled(e.target.checked);
            gameManager.saveProgress();
        });
        
        document.getElementById('locationToggle').addEventListener('change', (e) => {
            gameManager.settings.locationEnabled = e.target.checked;
            if (e.target.checked) {
                geolocationManager.init();
            } else {
                geolocationManager.stopWatching();
            }
            gameManager.saveProgress();
        });
        
        document.getElementById('tipsToggle').addEventListener('change', (e) => {
            gameManager.settings.tipsEnabled = e.target.checked;
            gameManager.saveProgress();
        });
        
        document.getElementById('btnResetProgress').addEventListener('click', () => {
            if (confirm('¿Estás seguro de que deseas reiniciar todo tu progreso? Esta acción no se puede deshacer.')) {
                gameManager.resetProgress();
                location.reload();
            }
        });
        
        document.addEventListener('click', () => {
            soundManager.init();
        }, { once: true });
    }
    
    handleMenuNavigation(screen) {
        soundManager.playSelect();
        
        switch(screen) {
            case 'collection':
                uiManager.showCollectionScreen('all');
                break;
            case 'discovered':
                uiManager.showCollectionScreen('discovered');
                break;
            case 'pending':
                uiManager.showCollectionScreen('pending');
                break;
            case 'categories':
                uiManager.showCollectionScreen('all');
                break;
            case 'profile':
                uiManager.showProfileScreen();
                break;
            case 'settings':
                uiManager.showSettingsScreen();
                break;
        }
    }
    
    async startScanning() {
        const selectedPlace = mapManager.selectedMarker;
        if (!selectedPlace) {
            showToast('Selecciona un lugar primero');
            return;
        }
        
        document.getElementById('markerInfo').classList.add('hidden');
        
        cameraManager.setTarget(selectedPlace);
        
        cameraManager.setOnSuccess((place) => {
            this.handleDiscoverySuccess(place);
        });
        
        uiManager.switchScreen('scan');
        
        soundManager.playScan();
        const cameraStarted = await cameraManager.startCamera();
        
        if (!cameraStarted) {
            setTimeout(() => {
                uiManager.switchScreen('main');
            }, 2000);
        }
    }
    
    stopScanning() {
        cameraManager.stopCamera();
        uiManager.switchScreen('main');
    }
    
    handleDiscoverySuccess(place) {
        const result = gameManager.discoverPlace(place.id);
        
        if (result.success) {
            soundManager.playSuccess();
            setTimeout(() => soundManager.playReward(), 500);
            
            mapManager.updateMarkerAppearance(place.id);
            
            uiManager.showDiscoveryScreen(place, result.xpGained);
        } else {
            showToast('Error al registrar el descubrimiento');
            uiManager.switchScreen('main');
        }
    }
    
    applySettings() {
        soundManager.setEnabled(gameManager.settings.soundEnabled);
        
        if (!gameManager.settings.locationEnabled) {
            geolocationManager.stopWatching();
        }
    }
}

let app;

document.addEventListener('DOMContentLoaded', () => {
    app = new VallartaGoApp();
    app.init();
});
