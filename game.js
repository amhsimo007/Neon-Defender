class Game {
    constructor() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.width = this.canvas.width;
        this.height = this.canvas.height;
        
        this.player = null;
        this.enemies = [];
        this.bullets = [];
        this.powerUps = [];
        this.particles = [];
        this.stars = [];
        
        this.score = 0;
        this.level = 1;
        this.lives = 3;
        this.highScore = this.loadHighScore();
        this.gameRunning = false;
        this.gamePaused = false;
        this.gameOver = false;
        
        this.keys = {};
        this.lastShot = 0;
        this.shotCooldown = 250;
        this.enemySpawnTimer = 0;
        this.enemySpawnInterval = 2000;
        this.powerUpSpawnTimer = 0;
        this.powerUpSpawnInterval = 10000;
        
        this.screenShake = 0;
        this.lastLevel = 1;
        this.gameStartTime = 0;
        this.defeatedBosses = 0;
        this.powerUpsCollected = 0;
        this.perfectLevels = 0;
        this.currentLevelDamage = 0;
        this.comboTimer = 0;
        this.maxCombo = 0;
        this.currentCombo = 0;
        this.shotsFired = 0;
        this.hits = 0;
        
        this.init();
    }
    
    init() {
        audio.init();
        this.setupEventListeners();
        this.createStars();
        this.createPlayer();
        this.updateUI();
    }
    
    setupEventListeners() {
        document.addEventListener('keydown', (e) => {
            this.keys[e.key.toLowerCase()] = true;
            if (e.key === ' ') {
                e.preventDefault();
            }
        });
        
        document.addEventListener('keyup', (e) => {
            this.keys[e.key.toLowerCase()] = false;
        });
        
        document.getElementById('startBtn').addEventListener('click', () => this.startGame());
        document.getElementById('pauseBtn').addEventListener('click', () => this.togglePause());
        document.getElementById('restartBtn').addEventListener('click', () => this.restartGame());
        document.getElementById('soundBtn').addEventListener('click', () => this.toggleSound());
        document.getElementById('achievementsBtn').addEventListener('click', () => this.showAchievements());
        document.getElementById('closeAchievementsBtn').addEventListener('click', () => this.hideAchievements());
        document.getElementById('helpBtn').addEventListener('click', () => this.showHelp());
        document.getElementById('closeHelpBtn').addEventListener('click', () => this.hideHelp());
    }
    
    createStars() {
        for (let i = 0; i < 100; i++) {
            this.stars.push({
                x: Math.random() * this.width,
                y: Math.random() * this.height,
                size: Math.random() * 2,
                speed: Math.random() * 0.5 + 0.1,
                opacity: Math.random() * 0.8 + 0.2
            });
        }
    }
    
    createPlayer() {
        this.player = {
            x: this.width / 2,
            y: this.height - 80,
            width: 40,
            height: 40,
            speed: 5,
            color: '#00ffff',
            powerUp: null,
            powerUpTime: 0,
            invulnerable: false,
            invulnerableTime: 0
        };
    }
    
    startGame() {
        this.gameRunning = true;
        this.gameOver = false;
        this.gamePaused = false;
        this.score = 0;
        this.level = 1;
        this.lives = 3;
        this.lastLevel = 1;
        this.gameStartTime = Date.now();
        this.defeatedBosses = 0;
        this.powerUpsCollected = 0;
        this.perfectLevels = 0;
        this.currentLevelDamage = 0;
        this.comboTimer = 0;
        this.maxCombo = 0;
        this.currentCombo = 0;
        this.shotsFired = 0;
        this.hits = 0;
        this.enemies = [];
        this.bullets = [];
        this.powerUps = [];
        this.particles = [];
        this.screenShake = 0;
        this.createPlayer();
        this.updateUI();
        
        document.getElementById('startBtn').disabled = true;
        document.getElementById('pauseBtn').disabled = false;
        document.getElementById('gameOverScreen').style.display = 'none';
        
        audio.startMusic();
        this.gameLoop();
    }
    
    togglePause() {
        if (!this.gameRunning || this.gameOver) return;
        
        this.gamePaused = !this.gamePaused;
        document.getElementById('pauseBtn').textContent = this.gamePaused ? 'RESUME' : 'PAUSE';
        
        if (!this.gamePaused) {
            this.gameLoop();
        }
    }
    
    restartGame() {
        document.getElementById('gameOverScreen').style.display = 'none';
        this.startGame();
    }
    
    toggleSound() {
        const enabled = audio.toggleSound();
        document.getElementById('soundBtn').textContent = enabled ? '🔊 SOUND' : '🔇 MUTE';
    }
    
    showAchievements() {
        this.updateAchievementsDisplay();
        document.getElementById('achievementsScreen').style.display = 'block';
        if (typeof audio !== 'undefined') {
            audio.play('powerup');
        }
    }
    
    hideAchievements() {
        document.getElementById('achievementsScreen').style.display = 'none';
    }
    
    showHelp() {
        document.getElementById('helpScreen').style.display = 'block';
        if (typeof audio !== 'undefined') {
            audio.play('powerup');
        }
    }
    
    hideHelp() {
        document.getElementById('helpScreen').style.display = 'none';
    }
    
    updateAchievementsDisplay() {
        const progress = achievements.getProgress();
        document.getElementById('achievementsProgress').textContent = `${progress.unlocked}/${progress.total} Unlocked`;
        
        const list = document.getElementById('achievementsList');
        list.innerHTML = '';
        
        achievements.achievements.forEach(achievement => {
            const item = document.createElement('div');
            item.className = `achievement-item ${achievement.unlocked ? 'unlocked' : ''}`;
            item.innerHTML = `
                <div class="icon">${achievement.icon}</div>
                <div class="info">
                    <div class="name">${achievement.name}</div>
                    <div class="description">${achievement.description}</div>
                </div>
                <div class="status">${achievement.unlocked ? '✓ UNLOCKED' : '🔒 LOCKED'}</div>
            `;
            list.appendChild(item);
        });
    }
    
    loadHighScore() {
        return parseInt(localStorage.getItem('neonDefenderHighScore') || '0');
    }
    
    saveHighScore() {
        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('neonDefenderHighScore', this.highScore.toString());
        }
    }
    
    gameLoop() {
        if (!this.gameRunning || this.gamePaused || this.gameOver) return;
        
        this.update();
        this.draw();
        
        requestAnimationFrame(() => this.gameLoop());
    }
    
    update() {
        this.updateStars();
        this.updatePlayer();
        this.updateBullets();
        this.updateEnemies();
        this.updatePowerUps();
        this.updateParticles();
        this.updateScreenShake();
        this.updateCombo();
        this.checkCollisions();
        this.spawnEnemies();
        this.spawnPowerUps();
        this.updateLevel();
        this.checkAchievements();
        this.updateUI();
    }
    
    updateStars() {
        this.stars.forEach(star => {
            star.y += star.speed;
            if (star.y > this.height) {
                star.y = 0;
                star.x = Math.random() * this.width;
            }
        });
    }
    
    updatePlayer() {
        if (this.keys['arrowleft'] || this.keys['a']) {
            this.player.x = Math.max(this.player.width / 2, this.player.x - this.player.speed);
        }
        if (this.keys['arrowright'] || this.keys['d']) {
            this.player.x = Math.min(this.width - this.player.width / 2, this.player.x + this.player.speed);
        }
        if (this.keys['arrowup'] || this.keys['w']) {
            this.player.y = Math.max(this.player.height / 2, this.player.y - this.player.speed);
        }
        if (this.keys['arrowdown'] || this.keys['s']) {
            this.player.y = Math.min(this.height - this.player.height / 2, this.player.y + this.player.speed);
        }
        
        if (this.keys[' ']) {
            this.shoot();
        }
        
        if (this.player.powerUpTime > 0) {
            this.player.powerUpTime--;
            if (this.player.powerUpTime === 0) {
                this.player.powerUp = null;
                document.getElementById('powerUpStatus').textContent = '';
            }
        }
        
        if (this.player.invulnerableTime > 0) {
            this.player.invulnerableTime--;
            if (this.player.invulnerableTime === 0) {
                this.player.invulnerable = false;
            }
        }
    }
    
    shoot() {
        const now = Date.now();
        const cooldown = this.player.powerUp === 'rapidFire' ? 100 : this.shotCooldown;
        
        if (now - this.lastShot > cooldown) {
            audio.play('shoot');
            this.shotsFired++;
            if (this.player.powerUp === 'tripleShot') {
                this.bullets.push(
                    this.createBullet(this.player.x - 15, this.player.y),
                    this.createBullet(this.player.x, this.player.y),
                    this.createBullet(this.player.x + 15, this.player.y)
                );
                this.shotsFired += 2;
            } else {
                this.bullets.push(this.createBullet(this.player.x, this.player.y));
            }
            this.lastShot = now;
        }
    }
    
    createBullet(x, y) {
        return {
            x: x,
            y: y,
            width: 4,
            height: 12,
            speed: 8,
            color: this.player.powerUp === 'powerShot' ? '#ffff00' : '#00ff00'
        };
    }
    
    updateBullets() {
        this.bullets = this.bullets.filter(bullet => {
            bullet.y -= bullet.speed;
            return bullet.y > -bullet.height;
        });
    }
    
    spawnEnemies() {
        const now = Date.now();
        if (now - this.enemySpawnTimer > this.enemySpawnInterval) {
            const enemyType = Math.random() < 0.7 ? 'basic' : (Math.random() < 0.5 ? 'fast' : 'heavy');
            this.enemies.push(this.createEnemy(enemyType));
            this.enemySpawnTimer = now;
        }
    }
    
    createEnemy(type) {
        const configs = {
            basic: { width: 30, height: 30, speed: 2, health: 1, color: '#ff00ff', points: 10 },
            fast: { width: 25, height: 25, speed: 4, health: 1, color: '#ffff00', points: 20 },
            heavy: { width: 40, height: 40, speed: 1, health: 3, color: '#ff0000', points: 30 }
        };
        
        const config = configs[type];
        return {
            x: Math.random() * (this.width - config.width) + config.width / 2,
            y: -config.height,
            ...config,
            type: type,
            shootTimer: Math.random() * 3000
        };
    }
    
    updateEnemies() {
        this.enemies = this.enemies.filter(enemy => {
            enemy.y += enemy.speed;
            
            if (enemy.type === 'fast') {
                enemy.x += Math.sin(enemy.y * 0.02) * 2;
            } else if (enemy.type === 'boss') {
                // Boss movement pattern
                enemy.pattern += 0.02;
                enemy.x = this.width / 2 + Math.sin(enemy.pattern) * 200;
                
                // Boss shooting
                const now = Date.now();
                if (now - enemy.shootTimer > enemy.shootInterval) {
                    this.bossShoot(enemy);
                    enemy.shootTimer = now;
                }
            } else {
                if (Math.random() < 0.001) {
                    this.enemyShoot(enemy);
                }
            }
            
            return enemy.y < this.height + enemy.height && enemy.health > 0;
        });
    }
    
    bossShoot(boss) {
        // Shoot 5 bullets in a spread pattern
        for (let i = -2; i <= 2; i++) {
            this.bullets.push({
                x: boss.x + i * 15,
                y: boss.y + boss.height / 2,
                width: 6,
                height: 10,
                speed: -4,
                color: '#ff1493',
                isEnemy: true
            });
        }
    }
    
    spawnPowerUps() {
        const now = Date.now();
        if (now - this.powerUpSpawnTimer > this.powerUpSpawnInterval) {
            const types = ['tripleShot', 'rapidFire', 'powerShot', 'shield', 'health'];
            const type = types[Math.floor(Math.random() * types.length)];
            this.powerUps.push(this.createPowerUp(type));
            this.powerUpSpawnTimer = now;
        }
    }
    
    createPowerUp(type) {
        const colors = {
            tripleShot: '#00ffff',
            rapidFire: '#ff00ff',
            powerShot: '#ffff00',
            shield: '#00ff00',
            health: '#ff0000'
        };
        
        return {
            x: Math.random() * (this.width - 30) + 15,
            y: -30,
            width: 30,
            height: 30,
            speed: 2,
            type: type,
            color: colors[type]
        };
    }
    
    updatePowerUps() {
        this.powerUps = this.powerUps.filter(powerUp => {
            powerUp.y += powerUp.speed;
            return powerUp.y < this.height + powerUp.height;
        });
    }
    
    updateParticles() {
        this.particles = this.particles.filter(particle => {
            particle.x += particle.vx;
            particle.y += particle.vy;
            particle.life--;
            particle.opacity = particle.life / particle.maxLife;
            return particle.life > 0;
        });
    }
    
    updateCombo() {
        if (this.currentCombo > 0) {
            this.comboTimer--;
            if (this.comboTimer <= 0) {
                this.currentCombo = 0;
            }
        }
    }
    
    checkAchievements() {
        achievements.checkAchievements(this);
    }
    
    get survivalTime() {
        return this.gameRunning ? Date.now() - this.gameStartTime : 0;
    }
    
    updateScreenShake() {
        if (this.screenShake > 0) {
            this.screenShake--;
        }
    }
    
    spawnBoss() {
        this.enemies.push(this.createBoss());
    }
    
    createBoss() {
        return {
            x: this.width / 2,
            y: -60,
            width: 80,
            height: 60,
            speed: 1,
            health: 20,
            maxHealth: 20,
            color: '#ff1493',
            points: 500,
            type: 'boss',
            shootTimer: 0,
            shootInterval: 1000,
            pattern: 0
        };
    }
    
    checkCollisions() {
        this.checkBulletEnemyCollisions();
        this.checkPlayerEnemyCollisions();
        this.checkPlayerPowerUpCollisions();
        this.checkBulletPlayerCollisions();
    }
    
    checkBulletEnemyCollisions() {
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            if (bullet.isEnemy) continue;
            
            for (let j = this.enemies.length - 1; j >= 0; j--) {
                const enemy = this.enemies[j];
                if (this.isColliding(bullet, enemy)) {
                    enemy.health--;
                    this.hits++;
                    
                    if (this.player.powerUp === 'powerShot') {
                        enemy.health--;
                    }
                    
                    this.createExplosion(enemy.x, enemy.y, enemy.color);
                    
                    if (enemy.health <= 0) {
                        this.score += enemy.points;
                        this.createExplosion(enemy.x, enemy.y, enemy.color, true);
                        audio.play('explosion');
                        this.screenShake = enemy.type === 'boss' ? 20 : 5;
                        
                        if (enemy.type === 'boss') {
                            this.defeatedBosses++;
                        }
                        
                        this.enemies.splice(j, 1);
                        
                        // Update combo
                        this.currentCombo++;
                        this.comboTimer = 600; // 10 seconds at 60fps
                        if (this.currentCombo > this.maxCombo) {
                            this.maxCombo = this.currentCombo;
                        }
                    } else {
                        audio.play('hit');
                    }
                    
                    this.bullets.splice(i, 1);
                    break;
                }
            }
        }
    }
    
    checkPlayerEnemyCollisions() {
        if (this.player.invulnerable) return;
        
        for (let i = this.enemies.length - 1; i >= 0; i--) {
            const enemy = this.enemies[i];
            if (this.isColliding(this.player, enemy)) {
                this.playerHit();
                this.createExplosion(enemy.x, enemy.y, enemy.color, true);
                audio.play('explosion');
                this.screenShake = 10;
                this.currentLevelDamage++;
                this.enemies.splice(i, 1);
            }
        }
    }
    
    checkPlayerPowerUpCollisions() {
        for (let i = this.powerUps.length - 1; i >= 0; i--) {
            const powerUp = this.powerUps[i];
            if (this.isColliding(this.player, powerUp)) {
                this.applyPowerUp(powerUp.type);
                this.createExplosion(powerUp.x, powerUp.y, powerUp.color);
                audio.play('powerup');
                this.powerUpsCollected++;
                this.powerUps.splice(i, 1);
            }
        }
    }
    
    isColliding(obj1, obj2) {
        return obj1.x < obj2.x + obj2.width &&
               obj1.x + obj1.width > obj2.x &&
               obj1.y < obj2.y + obj2.height &&
               obj1.y + obj1.height > obj2.y;
    }
    
    applyPowerUp(type) {
        switch (type) {
            case 'tripleShot':
            case 'rapidFire':
            case 'powerShot':
                this.player.powerUp = type;
                this.player.powerUpTime = 300;
                document.getElementById('powerUpStatus').textContent = type.toUpperCase();
                break;
            case 'shield':
                this.player.invulnerable = true;
                this.player.invulnerableTime = 180;
                document.getElementById('powerUpStatus').textContent = 'SHIELD ACTIVE';
                break;
            case 'health':
                this.lives = Math.min(this.lives + 1, 5);
                document.getElementById('powerUpStatus').textContent = 'HEALTH +1';
                break;
        }
    }
    
    checkBulletPlayerCollisions() {
        if (this.player.invulnerable) return;
        
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            const bullet = this.bullets[i];
            if (!bullet.isEnemy) continue;
            
            if (this.isColliding(this.player, bullet)) {
                this.playerHit();
                audio.play('hit');
                this.screenShake = 8;
                this.currentLevelDamage++;
                this.bullets.splice(i, 1);
            }
        }
    }
    
    createExplosion(x, y, color, large = false) {
        const particleCount = large ? 20 : 10;
        for (let i = 0; i < particleCount; i++) {
            const angle = (Math.PI * 2 * i) / particleCount;
            const speed = large ? Math.random() * 5 + 2 : Math.random() * 3 + 1;
            this.particles.push({
                x: x,
                y: y,
                vx: Math.cos(angle) * speed,
                vy: Math.sin(angle) * speed,
                size: large ? Math.random() * 4 + 2 : Math.random() * 2 + 1,
                color: color,
                life: large ? 30 : 20,
                maxLife: large ? 30 : 20,
                opacity: 1
            });
        }
    }
    
    playerHit() {
        this.lives--;
        this.player.invulnerable = true;
        this.player.invulnerableTime = 120;
        this.createExplosion(this.player.x, this.player.y, '#00ffff');
        audio.play('hit');
        this.screenShake = 15;
        this.currentCombo = 0;
        
        if (this.lives <= 0) {
            this.endGame();
        }
    }
    
    draw() {
        this.ctx.save();
        
        // Apply screen shake
        if (this.screenShake > 0) {
            const shakeX = (Math.random() - 0.5) * this.screenShake;
            const shakeY = (Math.random() - 0.5) * this.screenShake;
            this.ctx.translate(shakeX, shakeY);
        }
        
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        this.ctx.fillRect(0, 0, this.width, this.height);
        
        this.drawStars();
        this.drawParticles();
        this.drawPowerUps();
        this.drawEnemies();
        this.drawBullets();
        this.drawPlayer();
        
        this.ctx.restore();
    }
    
    drawStars() {
        this.stars.forEach(star => {
            this.ctx.fillStyle = `rgba(255, 255, 255, ${star.opacity})`;
            this.ctx.fillRect(star.x, star.y, star.size, star.size);
        });
    }
    
    drawPlayer() {
        this.ctx.save();
        this.ctx.translate(this.player.x, this.player.y);
        
        if (this.player.invulnerable && Math.floor(this.player.invulnerableTime / 5) % 2 === 0) {
            this.ctx.globalAlpha = 0.5;
        }
        
        this.ctx.fillStyle = this.player.color;
        this.ctx.shadowBlur = 20;
        this.ctx.shadowColor = this.player.color;
        
        this.ctx.beginPath();
        this.ctx.moveTo(0, -this.player.height / 2);
        this.ctx.lineTo(-this.player.width / 2, this.player.height / 2);
        this.ctx.lineTo(0, this.player.height / 3);
        this.ctx.lineTo(this.player.width / 2, this.player.height / 2);
        this.ctx.closePath();
        this.ctx.fill();
        
        this.ctx.restore();
    }
    
    drawEnemies() {
        this.enemies.forEach(enemy => {
            this.ctx.save();
            this.ctx.translate(enemy.x, enemy.y);
            
            this.ctx.fillStyle = enemy.color;
            this.ctx.shadowBlur = 15;
            this.ctx.shadowColor = enemy.color;
            
            if (enemy.type === 'basic') {
                this.ctx.fillRect(-enemy.width / 2, -enemy.height / 2, enemy.width, enemy.height);
            } else if (enemy.type === 'fast') {
                this.ctx.beginPath();
                this.ctx.arc(0, 0, enemy.width / 2, 0, Math.PI * 2);
                this.ctx.fill();
            } else if (enemy.type === 'heavy') {
                this.ctx.beginPath();
                this.ctx.moveTo(0, -enemy.height / 2);
                this.ctx.lineTo(-enemy.width / 2, enemy.height / 2);
                this.ctx.lineTo(enemy.width / 2, enemy.height / 2);
                this.ctx.closePath();
                this.ctx.fill();
            } else if (enemy.type === 'boss') {
                // Draw boss as a larger, more complex shape
                this.ctx.beginPath();
                this.ctx.moveTo(0, -enemy.height / 2);
                this.ctx.lineTo(-enemy.width / 2, 0);
                this.ctx.lineTo(-enemy.width / 3, enemy.height / 2);
                this.ctx.lineTo(enemy.width / 3, enemy.height / 2);
                this.ctx.lineTo(enemy.width / 2, 0);
                this.ctx.closePath();
                this.ctx.fill();
                
                // Draw health bar
                if (enemy.health < enemy.maxHealth) {
                    this.ctx.fillStyle = '#ff0000';
                    this.ctx.fillRect(-enemy.width / 2, -enemy.height / 2 - 10, enemy.width, 5);
                    this.ctx.fillStyle = '#00ff00';
                    this.ctx.fillRect(-enemy.width / 2, -enemy.height / 2 - 10, enemy.width * (enemy.health / enemy.maxHealth), 5);
                }
            }
            
            this.ctx.restore();
        });
    }
    
    drawBullets() {
        this.bullets.forEach(bullet => {
            this.ctx.fillStyle = bullet.color;
            this.ctx.shadowBlur = 10;
            this.ctx.shadowColor = bullet.color;
            this.ctx.fillRect(bullet.x - bullet.width / 2, bullet.y - bullet.height / 2, bullet.width, bullet.height);
        });
    }
    
    drawPowerUps() {
        this.powerUps.forEach(powerUp => {
            this.ctx.save();
            this.ctx.translate(powerUp.x, powerUp.y);
            this.ctx.rotate(Date.now() * 0.002);
            
            this.ctx.fillStyle = powerUp.color;
            this.ctx.shadowBlur = 20;
            this.ctx.shadowColor = powerUp.color;
            
            this.ctx.fillRect(-powerUp.width / 2, -powerUp.height / 2, powerUp.width, powerUp.height);
            
            this.ctx.restore();
        });
    }
    
    drawParticles() {
        this.particles.forEach(particle => {
            this.ctx.fillStyle = particle.color;
            this.ctx.globalAlpha = particle.opacity;
            this.ctx.fillRect(particle.x - particle.size / 2, particle.y - particle.size / 2, particle.size, particle.size);
        });
        this.ctx.globalAlpha = 1;
    }
    
    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('level').textContent = this.level;
        document.getElementById('lives').textContent = this.lives;
        document.getElementById('highScore').textContent = this.highScore;
    }
    
    updateLevel() {
        const newLevel = Math.floor(this.score / 100) + 1;
        if (newLevel > this.level) {
            // Check if previous level was perfect
            if (this.currentLevelDamage === 0 && this.level > 1) {
                this.perfectLevels++;
            }
            
            this.level = newLevel;
            this.lastLevel = newLevel;
            this.currentLevelDamage = 0;
            this.enemySpawnInterval = Math.max(500, 2000 - (this.level - 1) * 200);
            this.powerUpSpawnInterval = Math.max(5000, 10000 - (this.level - 1) * 500);
            audio.play('levelup');
            this.screenShake = 10;
            
            // Spawn boss every 5 levels
            if (this.level % 5 === 0) {
                this.spawnBoss();
            }
        }
    }
    
    endGame() {
        this.gameOver = true;
        this.gameRunning = false;
        audio.stopMusic();
        audio.play('gameover');
        
        this.saveHighScore();
        
        document.getElementById('finalScore').textContent = this.score;
        document.getElementById('finalLevel').textContent = this.level;
        document.getElementById('gameOverHighScore').textContent = this.highScore;
        document.getElementById('gameOverScreen').style.display = 'block';
        document.getElementById('startBtn').disabled = false;
        document.getElementById('pauseBtn').disabled = true;
    }
}

const game = new Game();
