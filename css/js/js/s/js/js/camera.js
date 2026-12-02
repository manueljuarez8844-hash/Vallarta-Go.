class CameraManager {
    constructor() {
        this.model = null;
        this.webcam = null;
        this.canvas = null;
        this.isScanning = false;
        this.currentTarget = null;
        this.useFrontCamera = false;
        this.confirmationCount = 0;
        this.onSuccessCallback = null;
    }
    
    async loadModel() {
        try {
            const modelURL = GAME_CONFIG.modelURL + 'model.json';
            const metadataURL = GAME_CONFIG.modelURL + 'metadata.json';
            
            this.model = await tmImage.load(modelURL, metadataURL);
            console.log('Modelo cargado exitosamente');
            console.log('Clases:', this.model.getClassLabels());
            return true;
        } catch (error) {
            console.error('Error cargando modelo:', error);
            showToast('Error al cargar el modelo de reconocimiento');
            return false;
        }
    }
    
    async startCamera() {
        try {
            this.webcam = document.getElementById('webcam');
            this.canvas = document.getElementById('canvas');
            
            const constraints = {
                video: {
                    facingMode: this.useFrontCamera ? 'user' : 'environment',
                    width: { ideal: 640 },
                    height: { ideal: 480 }
                }
            };
            
            const stream = await navigator.mediaDevices.getUserMedia(constraints);
            this.webcam.srcObject = stream;
            
            await new Promise(resolve => {
                this.webcam.onloadedmetadata = () => {
                    this.webcam.play();
                    resolve();
                };
            });
            
            this.startRecognition();
            
            return true;
        } catch (error) {
            console.error('Error al acceder a la cámara:', error);
            
            if (error.name === 'NotAllowedError') {
                showToast('Permiso de cámara denegado.');
            } else if (error.name === 'NotFoundError') {
                showToast('No se encontró ninguna cámara.');
            } else {
                showToast('Error al acceder a la cámara.');
            }
            
            return false;
        }
    }
    
    stopCamera() {
        if (this.webcam && this.webcam.srcObject) {
            const tracks = this.webcam.srcObject.getTracks();
            tracks.forEach(track => track.stop());
            this.webcam.srcObject = null;
        }
        this.isScanning = false;
        this.confirmationCount = 0;
    }
    
    async switchCamera() {
        this.useFrontCamera = !this.useFrontCamera;
        this.stopCamera();
        await this.startCamera();
    }
    
    startRecognition() {
        this.isScanning = true;
        this.confirmationCount = 0;
        this.recognitionLoop();
    }
    
    async recognitionLoop() {
        if (!this.isScanning || !this.model || !this.webcam) return;
        
        try {
            const predictions = await this.model.predict(this.webcam);
            
            let maxPrediction = null;
            let maxConfidence = 0;
            
            predictions.forEach(pred => {
                if (pred.probability > maxConfidence) {
                    maxConfidence = pred.probability;
                    maxPrediction = pred;
                }
            });
            
            this.updateRecognitionUI(maxPrediction, maxConfidence);
            
            if (maxPrediction && maxConfidence >= GAME_CONFIG.confidenceThreshold) {
                this.handlePrediction(maxPrediction, maxConfidence);
            } else {
                this.confirmationCount = 0;
            }
            
            if (this.isScanning) {
                requestAnimationFrame(() => this.recognitionLoop());
            }
        } catch (error) {
            console.error('Error en reconocimiento:', error);
            if (this.isScanning) {
                setTimeout(() => this.recognitionLoop(), 100);
            }
        }
    }
    
    updateRecognitionUI(prediction, confidence) {
        const status = document.getElementById('recognitionStatus');
        const confidenceBar = document.getElementById('confidenceBar');
        const confidenceFill = document.getElementById('confidenceFill');
        const confidenceText = document.getElementById('confidenceText');
        
        if (prediction && confidence > 0.3) {
            confidenceBar.classList.remove('hidden');
            const percentage = Math.round(confidence * 100);
            confidenceFill.style.width = percentage + '%';
            confidenceText.textContent = percentage + '%';
            
            if (confidence >= GAME_CONFIG.confidenceThreshold) {
                status.innerHTML = `<p>✓ ${prediction.className}</p>`;
            } else {
                status.innerHTML = '<p>Buscando...</p>';
            }
        } else {
            confidenceBar.classList.add('hidden');
            status.innerHTML = '<p>Buscando...</p>';
        }
    }
    
    handlePrediction(prediction, confidence) {
        const predictedLabel = prediction.className;
        const targetPlace = PLACES_DATA[this.currentTarget];
        
        if (!targetPlace) return;
        
        if (predictedLabel === targetPlace.label) {
            this.confirmationCount++;
            
            if (this.confirmationCount >= GAME_CONFIG.confirmationsRequired) {
                this.isScanning = false;
                this.stopCamera();
                this.onDiscoverySuccess(targetPlace);
            }
        } else if (predictedLabel !== 'Ningun lugar' && predictedLabel !== targetPlace.label) {
            if (this.confirmationCount > 0) {
                this.confirmationCount = 0;
                showToast('Este no es el lugar seleccionado.');
            }
        } else {
            this.confirmationCount = 0;
        }
    }
    
    onDiscoverySuccess(place) {
        if (this.onSuccessCallback) {
            this.onSuccessCallback(place);
        }
    }
    
    setTarget(placeId) {
        this.currentTarget = placeId;
        const place = PLACES_DATA[placeId];
        if (place) {
            document.getElementById('targetName').textContent = place.name;
        }
    }
    
    setOnSuccess(callback) {
        this.onSuccessCallback = callback;
    }
}

const cameraManager = new CameraManager();
