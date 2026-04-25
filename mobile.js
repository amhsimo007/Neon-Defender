class MobileControls {
    constructor() {
        this.joystick = document.getElementById('touchJoystick');
        this.joystickKnob = document.getElementById('joystickKnob');
        this.fireButton = document.getElementById('touchFireButton');
        
        this.joystickActive = false;
        this.fireActive = false;
        this.joystickCenter = { x: 0, y: 0 };
        this.joystickPosition = { x: 0, y: 0 };
        
        this.isMobile = this.detectMobile();
        
        if (this.isMobile) {
            this.init();
        }
    }
    
    detectMobile() {
        return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) ||
               'ontouchstart' in window ||
               navigator.maxTouchPoints > 0;
    }
    
    init() {
        this.setupJoystick();
        this.setupFireButton();
    }
    
    setupJoystick() {
        this.joystick.addEventListener('touchstart', (e) => this.handleJoystickStart(e), { passive: false });
        this.joystick.addEventListener('touchmove', (e) => this.handleJoystickMove(e), { passive: false });
        this.joystick.addEventListener('touchend', (e) => this.handleJoystickEnd(e), { passive: false });
        
        // Mouse events for testing
        this.joystick.addEventListener('mousedown', (e) => this.handleJoystickStart(e));
        this.joystick.addEventListener('mousemove', (e) => this.handleJoystickMove(e));
        this.joystick.addEventListener('mouseup', (e) => this.handleJoystickEnd(e));
        this.joystick.addEventListener('mouseleave', (e) => this.handleJoystickEnd(e));
    }
    
    setupFireButton() {
        this.fireButton.addEventListener('touchstart', (e) => this.handleFireStart(e), { passive: false });
        this.fireButton.addEventListener('touchend', (e) => this.handleFireEnd(e), { passive: false });
        
        // Mouse events for testing
        this.fireButton.addEventListener('mousedown', (e) => this.handleFireStart(e));
        this.fireButton.addEventListener('mouseup', (e) => this.handleFireEnd(e));
        this.fireButton.addEventListener('mouseleave', (e) => this.handleFireEnd(e));
    }
    
    handleJoystickStart(e) {
        e.preventDefault();
        this.joystickActive = true;
        
        const rect = this.joystick.getBoundingClientRect();
        this.joystickCenter = {
            x: rect.left + rect.width / 2,
            y: rect.top + rect.height / 2
        };
        
        const touch = this.getTouchOrMouse(e);
        this.updateJoystickPosition(touch.clientX, touch.clientY);
    }
    
    handleJoystickMove(e) {
        if (!this.joystickActive) return;
        e.preventDefault();
        
        const touch = this.getTouchOrMouse(e);
        this.updateJoystickPosition(touch.clientX, touch.clientY);
    }
    
    handleJoystickEnd(e) {
        e.preventDefault();
        this.joystickActive = false;
        this.joystickPosition = { x: 0, y: 0 };
        this.updateJoystickKnob();
        
        // Clear movement keys
        if (typeof game !== 'undefined') {
            game.keys['arrowleft'] = false;
            game.keys['arrowright'] = false;
            game.keys['arrowup'] = false;
            game.keys['arrowdown'] = false;
            game.keys['a'] = false;
            game.keys['d'] = false;
            game.keys['w'] = false;
            game.keys['s'] = false;
        }
    }
    
    handleFireStart(e) {
        e.preventDefault();
        this.fireActive = true;
        
        if (typeof game !== 'undefined') {
            game.keys[' '] = true;
        }
    }
    
    handleFireEnd(e) {
        e.preventDefault();
        this.fireActive = false;
        
        if (typeof game !== 'undefined') {
            game.keys[' '] = false;
        }
    }
    
    getTouchOrMouse(e) {
        if (e.touches && e.touches.length > 0) {
            return e.touches[0];
        } else if (e.changedTouches && e.changedTouches.length > 0) {
            return e.changedTouches[0];
        }
        return e;
    }
    
    updateJoystickPosition(clientX, clientY) {
        const deltaX = clientX - this.joystickCenter.x;
        const deltaY = clientY - this.joystickCenter.y;
        
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);
        const maxDistance = this.joystick.offsetWidth / 2 - this.joystickKnob.offsetWidth / 2;
        
        if (distance <= maxDistance) {
            this.joystickPosition = { x: deltaX, y: deltaY };
        } else {
            const angle = Math.atan2(deltaY, deltaX);
            this.joystickPosition = {
                x: Math.cos(angle) * maxDistance,
                y: Math.sin(angle) * maxDistance
            };
        }
        
        this.updateJoystickKnob();
        this.updateGameKeys();
    }
    
    updateJoystickKnob() {
        const knobX = this.joystickPosition.x;
        const knobY = this.joystickPosition.y;
        
        this.joystickKnob.style.transform = `translate(calc(-50% + ${knobX}px), calc(-50% + ${knobY}px))`;
    }
    
    updateGameKeys() {
        if (typeof game === 'undefined') return;
        
        const threshold = 0.3; // 30% threshold for movement
        const normalizedX = this.joystickPosition.x / (this.joystick.offsetWidth / 2);
        const normalizedY = this.joystickPosition.y / (this.joystick.offsetHeight / 2);
        
        // Clear all movement keys first
        game.keys['arrowleft'] = false;
        game.keys['arrowright'] = false;
        game.keys['arrowup'] = false;
        game.keys['arrowdown'] = false;
        game.keys['a'] = false;
        game.keys['d'] = false;
        game.keys['w'] = false;
        game.keys['s'] = false;
        
        // Set movement keys based on joystick position
        if (normalizedX < -threshold) {
            game.keys['arrowleft'] = true;
            game.keys['a'] = true;
        }
        if (normalizedX > threshold) {
            game.keys['arrowright'] = true;
            game.keys['d'] = true;
        }
        if (normalizedY < -threshold) {
            game.keys['arrowup'] = true;
            game.keys['w'] = true;
        }
        if (normalizedY > threshold) {
            game.keys['arrowdown'] = true;
            game.keys['s'] = true;
        }
    }
}

// Initialize mobile controls when page loads
document.addEventListener('DOMContentLoaded', () => {
    new MobileControls();
});
