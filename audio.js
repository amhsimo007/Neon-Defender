class AudioManager {
    constructor() {
        this.context = null;
        this.sounds = {};
        this.musicVolume = 0.3;
        this.sfxVolume = 0.5;
        this.enabled = true;
        this.musicPlaying = false;
        this.currentMusic = null;
    }
    
    init() {
        try {
            window.AudioContext = window.AudioContext || window.webkitAudioContext;
            this.context = new AudioContext();
            this.createSounds();
            this.createMusic();
        } catch (e) {
            console.log('Audio not supported, game will run without sound');
            this.enabled = false;
        }
    }
    
    createSounds() {
        // Laser shot sound
        this.sounds.shoot = () => {
            if (!this.enabled || !this.context) return;
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            oscillator.frequency.setValueAtTime(800, this.context.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(400, this.context.currentTime + 0.1);
            
            gainNode.gain.setValueAtTime(this.sfxVolume, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.1);
            
            oscillator.start(this.context.currentTime);
            oscillator.stop(this.context.currentTime + 0.1);
        };
        
        // Explosion sound
        this.sounds.explosion = () => {
            if (!this.enabled || !this.context) return;
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();
            const filter = this.context.createBiquadFilter();
            
            oscillator.connect(filter);
            filter.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(100, this.context.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(40, this.context.currentTime + 0.2);
            
            filter.type = 'lowpass';
            filter.frequency.setValueAtTime(1000, this.context.currentTime);
            filter.frequency.exponentialRampToValueAtTime(100, this.context.currentTime + 0.2);
            
            gainNode.gain.setValueAtTime(this.sfxVolume, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.2);
            
            oscillator.start(this.context.currentTime);
            oscillator.stop(this.context.currentTime + 0.2);
        };
        
        // Power-up sound
        this.sounds.powerup = () => {
            if (!this.enabled || !this.context) return;
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(400, this.context.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(800, this.context.currentTime + 0.15);
            
            gainNode.gain.setValueAtTime(this.sfxVolume, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.15);
            
            oscillator.start(this.context.currentTime);
            oscillator.stop(this.context.currentTime + 0.15);
        };
        
        // Hit sound
        this.sounds.hit = () => {
            if (!this.enabled || !this.context) return;
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            oscillator.type = 'square';
            oscillator.frequency.setValueAtTime(200, this.context.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(100, this.context.currentTime + 0.05);
            
            gainNode.gain.setValueAtTime(this.sfxVolume * 0.5, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.05);
            
            oscillator.start(this.context.currentTime);
            oscillator.stop(this.context.currentTime + 0.05);
        };
        
        // Game over sound
        this.sounds.gameover = () => {
            if (!this.enabled || !this.context) return;
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            oscillator.type = 'sawtooth';
            oscillator.frequency.setValueAtTime(400, this.context.currentTime);
            oscillator.frequency.exponentialRampToValueAtTime(100, this.context.currentTime + 0.5);
            
            gainNode.gain.setValueAtTime(this.sfxVolume, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.5);
            
            oscillator.start(this.context.currentTime);
            oscillator.stop(this.context.currentTime + 0.5);
        };
        
        // Level up sound
        this.sounds.levelup = () => {
            if (!this.enabled || !this.context) return;
            const oscillator = this.context.createOscillator();
            const gainNode = this.context.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(this.context.destination);
            
            oscillator.type = 'sine';
            oscillator.frequency.setValueAtTime(400, this.context.currentTime);
            oscillator.frequency.setValueAtTime(500, this.context.currentTime + 0.1);
            oscillator.frequency.setValueAtTime(600, this.context.currentTime + 0.2);
            
            gainNode.gain.setValueAtTime(this.sfxVolume, this.context.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, this.context.currentTime + 0.3);
            
            oscillator.start(this.context.currentTime);
            oscillator.stop(this.context.currentTime + 0.3);
        };
    }
    
    createMusic() {
        this.sounds.music = () => {
            if (!this.enabled || !this.context || this.musicPlaying) return;
            
            const playNote = (frequency, startTime, duration) => {
                const oscillator = this.context.createOscillator();
                const gainNode = this.context.createGain();
                
                oscillator.connect(gainNode);
                gainNode.connect(this.context.destination);
                
                oscillator.type = 'triangle';
                oscillator.frequency.setValueAtTime(frequency, startTime);
                
                gainNode.gain.setValueAtTime(0, startTime);
                gainNode.gain.linearRampToValueAtTime(this.musicVolume, startTime + 0.05);
                gainNode.gain.linearRampToValueAtTime(this.musicVolume, startTime + duration - 0.05);
                gainNode.gain.linearRampToValueAtTime(0, startTime + duration);
                
                oscillator.start(startTime);
                oscillator.stop(startTime + duration);
            };
            
            const melody = [
                {note: 261.63, duration: 0.2}, // C
                {note: 293.66, duration: 0.2}, // D
                {note: 329.63, duration: 0.2}, // E
                {note: 261.63, duration: 0.2}, // C
                {note: 329.63, duration: 0.2}, // E
                {note: 392.00, duration: 0.4}, // G
                {note: 329.63, duration: 0.4}, // E
            ];
            
            const playMelody = () => {
                if (!this.musicPlaying) return;
                
                const now = this.context.currentTime;
                let currentTime = now;
                
                melody.forEach(({note, duration}) => {
                    playNote(note, currentTime, duration);
                    currentTime += duration;
                });
                
                setTimeout(() => {
                    if (this.musicPlaying) playMelody();
                }, melody.reduce((sum, {duration}) => sum + duration, 0) * 1000);
            };
            
            this.musicPlaying = true;
            playMelody();
        };
    }
    
    play(soundName) {
        if (this.sounds[soundName]) {
            this.sounds[soundName]();
        }
    }
    
    startMusic() {
        this.musicPlaying = true;
        this.play('music');
    }
    
    stopMusic() {
        this.musicPlaying = false;
    }
    
    toggleSound() {
        this.enabled = !this.enabled;
        if (!this.enabled) {
            this.stopMusic();
        } else {
            this.startMusic();
        }
        return this.enabled;
    }
}

const audio = new AudioManager();
