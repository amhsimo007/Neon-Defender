class AchievementSystem {
    constructor() {
        this.achievements = [
            {
                id: 'first_kill',
                name: 'First Blood',
                description: 'Destroy your first enemy',
                icon: '🎯',
                unlocked: false,
                check: (game) => game.score >= 10
            },
            {
                id: 'score_100',
                name: 'Century',
                description: 'Score 100 points',
                icon: '💯',
                unlocked: false,
                check: (game) => game.score >= 100
            },
            {
                id: 'score_500',
                name: 'High Scorer',
                description: 'Score 500 points',
                icon: '⭐',
                unlocked: false,
                check: (game) => game.score >= 500
            },
            {
                id: 'score_1000',
                name: 'Elite Pilot',
                description: 'Score 1000 points',
                icon: '🏆',
                unlocked: false,
                check: (game) => game.score >= 1000
            },
            {
                id: 'level_5',
                name: 'Veteran',
                description: 'Reach level 5',
                icon: '🎖️',
                unlocked: false,
                check: (game) => game.level >= 5
            },
            {
                id: 'level_10',
                name: 'Master',
                description: 'Reach level 10',
                icon: '👑',
                unlocked: false,
                check: (game) => game.level >= 10
            },
            {
                id: 'boss_slayer',
                name: 'Boss Slayer',
                description: 'Defeat a boss',
                icon: '🐉',
                unlocked: false,
                check: (game) => game.defeatedBosses >= 1
            },
            {
                id: 'power_collector',
                name: 'Power Hungry',
                description: 'Collect 10 power-ups',
                icon: '⚡',
                unlocked: false,
                check: (game) => game.powerUpsCollected >= 10
            },
            {
                id: 'survivor',
                name: 'Survivor',
                description: 'Survive for 2 minutes',
                icon: '⏰',
                unlocked: false,
                check: (game) => game.survivalTime >= 120000
            },
            {
                id: 'perfect_level',
                name: 'Untouchable',
                description: 'Complete a level without taking damage',
                icon: '🛡️',
                unlocked: false,
                check: (game) => game.perfectLevels >= 1
            },
            {
                id: 'combo_master',
                name: 'Combo Master',
                description: 'Destroy 10 enemies in 10 seconds',
                icon: '🔥',
                unlocked: false,
                check: (game) => game.maxCombo >= 10
            },
            {
                id: 'sharpshooter',
                name: 'Sharpshooter',
                description: 'Achieve 90% accuracy in a game',
                icon: '🎪',
                unlocked: false,
                check: (game) => game.shotsFired > 0 && (game.hits / game.shotsFired) >= 0.9
            }
        ];
        
        this.loadAchievements();
        this.notifications = [];
    }
    
    loadAchievements() {
        const saved = localStorage.getItem('neonDefenderAchievements');
        if (saved) {
            const savedAchievements = JSON.parse(saved);
            this.achievements.forEach(achievement => {
                const saved = savedAchievements.find(a => a.id === achievement.id);
                if (saved) {
                    achievement.unlocked = saved.unlocked;
                }
            });
        }
    }
    
    saveAchievements() {
        localStorage.setItem('neonDefenderAchievements', JSON.stringify(this.achievements));
    }
    
    checkAchievements(game) {
        this.achievements.forEach(achievement => {
            if (!achievement.unlocked && achievement.check(game)) {
                this.unlockAchievement(achievement);
            }
        });
    }
    
    unlockAchievement(achievement) {
        achievement.unlocked = true;
        this.saveAchievements();
        this.showNotification(achievement);
    }
    
    showNotification(achievement) {
        const notification = document.createElement('div');
        notification.className = 'achievement-notification';
        notification.innerHTML = `
            <div class="achievement-icon">${achievement.icon}</div>
            <div class="achievement-info">
                <div class="achievement-name">Achievement Unlocked!</div>
                <div class="achievement-title">${achievement.name}</div>
                <div class="achievement-desc">${achievement.description}</div>
            </div>
        `;
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 100);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 500);
        }, 3000);
        
        if (typeof audio !== 'undefined') {
            audio.play('powerup');
        }
    }
    
    getProgress() {
        const unlocked = this.achievements.filter(a => a.unlocked).length;
        return {
            unlocked: unlocked,
            total: this.achievements.length,
            percentage: Math.round((unlocked / this.achievements.length) * 100)
        };
    }
    
    reset() {
        this.achievements.forEach(achievement => {
            achievement.unlocked = false;
        });
        this.saveAchievements();
    }
}

const achievements = new AchievementSystem();
