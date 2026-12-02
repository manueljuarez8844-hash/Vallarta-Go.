class SoundManager {
    constructor() {
        this.enabled = true;
        this.audioContext = null;
        this.initialized = false;
    }
    
    init() {
        if (this.initialized) return;
        try {
            this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
            this.initialized = true;
        } catch (e) {
            console.warn('Web Audio API no soportada:', e);
        }
    }
    
    playTone(frequency, duration, type = 'sine', volume = 0.3) {
        if (!this.enabled || !this.audioContext) return;
        
        const oscillator = this.audioContext.createOscillator();
        const gainNode = this.audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(this.audioContext.destination);
        
        oscillator.frequency.value = frequency;
        oscillator.type = type;
        
        gainNode.gain.setValueAtTime(volume, this.audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, this.audioContext.currentTime + duration);
        
        oscillator.start(this.audioContext.currentTime);
        oscillator.stop(this.audioContext.currentTime + duration);
    }
    
    playSelect() { this.playTone(800, 0.1, 'sine', 0.2); }
    
    playScan() {
        this.playTone(400, 0.15, 'square', 0.15);
        setTimeout(() => this.playTone(500, 0.15, 'square', 0.15), 150);
    }
    
    playSuccess() {
        this.playTone(523, 0.15, 'sine', 0.25);
        setTimeout(() => this.playTone(659, 0.15, 'sine', 0.25), 150);
        setTimeout(() => this.playTone(784, 0.25, 'sine', 0.3), 300);
    }
    
    playError() {
        this.playTone(200, 0.2, 'sawtooth', 0.2);
        setTimeout(() => this.playTone(150, 0.3, 'sawtooth', 0.2), 200);
    }
    
    playMenu() { this.playTone(600, 0.08, 'sine', 0.15); }
    
    playReward() {
        const notes = [523, 659, 784, 1047];
        notes.forEach((note, i) => {
            setTimeout(() => this.playTone(note, 0.12, 'sine', 0.2), i * 100);
        });
    }
    
    playUnlock() {
        this.playTone(440, 0.2, 'triangle', 0.2);
        setTimeout(() => this.playTone(880, 0.3, 'triangle', 0.25), 200);
    }
    
    toggle() {
        this.enabled = !this.enabled;
        return this.enabled;
    }
    
    setEnabled(enabled) {
        this.enabled = enabled;
    }
}

const soundManager = new SoundManager();
