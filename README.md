# Neon Defender - Enhanced Space Shooter Game

A modern, feature-rich space shooter game with neon aesthetics, built with HTML5 Canvas and JavaScript.

## 🎮 Game Features

### Core Gameplay
- **Smooth Controls**: Arrow keys/WASD (desktop) or touch controls (mobile)
- **Progressive Difficulty**: Game gets harder as you advance through levels
- **Score System**: Earn points by destroying enemies with combo multipliers
- **High Score System**: Persistent high scores using local storage
- **Lives System**: Start with 3 lives, can collect health power-ups

### Enemy Types
1. **Basic Enemies** (Purple squares) - Standard speed and health (10 points)
2. **Fast Enemies** (Yellow circles) - Move quickly in wave patterns (20 points)
3. **Heavy Enemies** (Red triangles) - Take 3 hits to destroy (30 points)
4. **Boss Enemies** (Pink diamonds) - Appear every 5 levels with health bars (500 points)

### Power-Ups
- **Triple Shot** (Cyan) - Shoot 3 bullets at once
- **Rapid Fire** (Magenta) - Increased fire rate
- **Power Shot** (Yellow) - Bullets deal double damage
- **Shield** (Green) - Temporary invulnerability
- **Health** (Red) - Restore one life

### Advanced Features
- **Achievement System**: 12 unlockable achievements with progress tracking
- **Boss Battles**: Challenging bosses every 5 levels with special attack patterns
- **Screen Shake**: Dynamic visual feedback for explosions and impacts
- **Combo System**: Build combos by destroying enemies quickly
- **Sound Effects**: Procedural audio using Web Audio API
- **Background Music**: Dynamic soundtrack that adapts to gameplay
- **Mobile Support**: Full touch controls for smartphones and tablets
- **Help System**: Comprehensive in-game tutorial and tips

### Visual Effects
- Neon cyberpunk aesthetic with glowing effects
- Particle explosions when enemies are destroyed
- Animated starfield background
- Power-up rotation animations
- Screen shake on impacts
- Achievement notifications
- Boss health bars

## 🚀 How to Play

### Desktop
1. Open `index.html` in a web browser
2. Click "START GAME" to begin
3. Use **Arrow Keys** or **WASD** to move your spaceship
4. Press **Space** to shoot at enemies
5. Collect power-ups to enhance your abilities
6. Unlock achievements by completing challenges

### Mobile
1. Open `index.html` on a mobile device
2. Use the **virtual joystick** to move
3. Tap the **fire button** to shoot
4. Touch controls automatically appear on mobile devices

## 🎯 Game Mechanics

- **Level Progression**: Advance levels every 100 points
- **Boss Spawning**: Bosses appear every 5 levels
- **Combo System**: Destroy enemies quickly to build combos
- **Power-Up Duration**: Most power-ups last 5 seconds (300 frames)
- **Invulnerability**: Brief protection after taking damage
- **Enemy AI**: Enemies shoot back with varying patterns
- **Achievement Tracking**: Progress saved between sessions

## 🏆 Achievements

Complete challenges to unlock 12 unique achievements:
- **First Blood** - Destroy your first enemy
- **Century** - Score 100 points
- **High Scorer** - Score 500 points
- **Elite Pilot** - Score 1000 points
- **Veteran** - Reach level 5
- **Master** - Reach level 10
- **Boss Slayer** - Defeat a boss
- **Power Hungry** - Collect 10 power-ups
- **Survivor** - Survive for 2 minutes
- **Untouchable** - Complete a level without taking damage
- **Combo Master** - Destroy 10 enemies in 10 seconds
- **Sharpshooter** - Achieve 90% accuracy

## 🛠️ Technical Details

- **Pure JavaScript**: No external dependencies
- **HTML5 Canvas**: Hardware-accelerated graphics
- **Web Audio API**: Procedural sound generation
- **Responsive Design**: Adapts to desktop and mobile
- **60 FPS Gameplay**: Smooth animation using requestAnimationFrame
- **Local Storage**: Persistent high scores and achievements
- **Touch Events**: Native mobile controls
- **Collision Detection**: Rectangle-based collision system

## 📁 Files Structure

```
neon-defender/
├── index.html          # Main game HTML file
├── styles.css          # Styling and visual effects
├── game.js             # Core game logic and mechanics
├── audio.js            # Sound effects and music system
├── achievements.js     # Achievement tracking and display
├── mobile.js           # Touch controls for mobile devices
└── README.md           # This documentation
```

## 🌟 Tips for High Scores

- Focus on dodging enemy bullets
- Prioritize collecting power-ups strategically
- Heavy enemies and bosses give the most points
- Use the edges of the screen for maneuvering
- Save shield power-ups for emergency situations
- Build combos by destroying enemies quickly
- Aim for perfect levels to unlock special achievements

## 🎨 Customization

The game is highly customizable:
- Modify enemy colors and properties in `game.js`
- Adjust difficulty by changing spawn intervals
- Add new power-up types by extending the power-up system
- Create new achievements in `achievements.js`
- Change visual themes by modifying CSS colors
- Add new sound effects in `audio.js`

## 🔧 Browser Compatibility

- **Chrome**: Full support
- **Firefox**: Full support
- **Safari**: Full support
- **Edge**: Full support
- **Mobile Safari**: Full touch support
- **Chrome Mobile**: Full touch support

Enjoy playing Neon Defender! 🚀
