class GeolocationManager {
    constructor() {
        this.watchId = null;
        this.enabled = true;
        this.currentPosition = null;
    }
    
    async init() {
        if (!navigator.geolocation) {
            this.showError('Geolocalización no soportada por este navegador');
            return false;
        }
        
        try {
            const position = await this.getCurrentPosition();
            this.currentPosition = position;
            
            mapManager.updatePlayerLocation([
                position.coords.latitude,
                position.coords.longitude
            ]);
            
            this.startWatching();
            
            return true;
        } catch (error) {
            this.handleError(error);
            return false;
        }
    }
    
    getCurrentPosition() {
        return new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(
                resolve,
                reject,
                {
                    enableHighAccuracy: true,
                    timeout: 10000,
                    maximumAge: 0
                }
            );
        });
    }
    
    startWatching() {
        if (this.watchId !== null) {
            navigator.geolocation.clearWatch(this.watchId);
        }
        
        this.watchId = navigator.geolocation.watchPosition(
            (position) => {
                this.currentPosition = position;
                mapManager.updatePlayerLocation([
                    position.coords.latitude,
                    position.coords.longitude
                ]);
            },
            (error) => {
                this.handleError(error);
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 1000
            }
        );
    }
    
    stopWatching() {
        if (this.watchId !== null) {
            navigator.geolocation.clearWatch(this.watchId);
            this.watchId = null;
        }
    }
    
    handleError(error) {
        let message = '';
        
        switch(error.code) {
            case error.PERMISSION_DENIED:
                message = 'Permiso de ubicación denegado. Puedes explorar el mapa manualmente.';
                this.enabled = false;
                break;
            case error.POSITION_UNAVAILABLE:
                message = 'Ubicación no disponible. Verifica tu conexión.';
                break;
            case error.TIMEOUT:
                message = 'Tiempo de espera agotado. Intenta de nuevo.';
                break;
            default:
                message = 'Error desconocido al obtener ubicación.';
        }
        
        console.warn('Error de geolocalización:', message);
        
        if (this.enabled) {
            showToast(message);
        }
    }
    
    showError(message) {
        showToast(message);
        console.error(message);
    }
    
    centerOnUser() {
        if (this.currentPosition) {
            mapManager.centerOnUser();
        } else if (this.enabled) {
            showToast('Obteniendo ubicación...');
        }
    }
}

const geolocationManager = new GeolocationManager();
