// Advanced Particle System
class Particle {
    constructor(x, y, vx, vy, type, options = {}) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.type = type;
        this.life = options.life || 1;
        this.maxLife = this.life;
        this.size = options.size || 5;
        this.color = options.color || '#fff';
        this.rotation = options.rotation || 0;
        this.rotationSpeed = options.rotationSpeed || 0;
        this.gravity = options.gravity !== undefined ? options.gravity : 0.3;
        this.friction = options.friction || 0.99;
        this.alpha = options.alpha || 1;
        this.fadeRate = options.fadeRate || 0.02;
        this.shape = options.shape || 'circle';
        this.trail = options.trail || false;
        this.bounce = options.bounce || 0;
    }

    update(deltaTime) {
        this.vy += this.gravity * deltaTime * 60;
        this.vx *= this.friction;
        this.vy *= this.friction;
        
        this.x += this.vx * deltaTime * 60;
        this.y += this.vy * deltaTime * 60;
        
        this.rotation += this.rotationSpeed * deltaTime * 60;
        this.life -= this.fadeRate;
        this.alpha = Math.max(0, this.life / this.maxLife);
        
        // Bounce off bottom
        if (this.bounce > 0 && this.y > window.innerHeight - 70) {
            this.y = window.innerHeight - 70;
            this.vy *= -this.bounce;
            this.vx *= 0.8;
        }
        
        return this.life > 0 && this.y < window.innerHeight + 100;
    }

    draw(ctx) {
        ctx.save();
        ctx.globalAlpha = this.alpha;
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        switch (this.shape) {
            case 'circle':
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.arc(0, 0, this.size, 0, Math.PI * 2);
                ctx.fill();
                break;
            
            case 'square':
                ctx.fillStyle = this.color;
                ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);
                break;
            
            case 'triangle':
                ctx.fillStyle = this.color;
                ctx.beginPath();
                ctx.moveTo(0, -this.size);
                ctx.lineTo(this.size, this.size);
                ctx.lineTo(-this.size, this.size);
                ctx.closePath();
                ctx.fill();
                break;
            
            case 'shard':
                ctx.fillStyle = this.color;
                ctx.strokeStyle = '#000';
                ctx.lineWidth = 1;
                ctx.beginPath();
                ctx.moveTo(0, -this.size);
                ctx.lineTo(this.size * 0.5, this.size * 0.3);
                ctx.lineTo(this.size * 0.2, this.size);
                ctx.lineTo(-this.size * 0.3, this.size * 0.5);
                ctx.lineTo(-this.size, 0);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                break;
            
            case 'spark':
                ctx.strokeStyle = this.color;
                ctx.lineWidth = 2;
                ctx.shadowBlur = 10;
                ctx.shadowColor = this.color;
                ctx.beginPath();
                ctx.moveTo(-this.size, 0);
                ctx.lineTo(this.size, 0);
                ctx.stroke();
                ctx.shadowBlur = 0;
                break;
        }

        ctx.restore();
    }
}

class ParticleSystem {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.lastTime = performance.now();
        this.animate();
    }

    addParticle(particle) {
        this.particles.push(particle);
    }

    createExplosion(x, y, count, options = {}) {
        for (let i = 0; i < count; i++) {
            const angle = (Math.PI * 2 * i) / count + Math.random() * 0.5;
            const speed = options.speed || (Math.random() * 5 + 3);
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed;
            
            this.addParticle(new Particle(x, y, vx, vy, 'explosion', {
                size: options.size || (Math.random() * 8 + 4),
                color: options.color || `hsl(${Math.random() * 60 + 10}, 100%, 50%)`,
                shape: options.shape || ['circle', 'square', 'triangle'][Math.floor(Math.random() * 3)],
                life: options.life || (Math.random() * 0.5 + 0.5),
                gravity: options.gravity || 0.3,
                rotationSpeed: (Math.random() - 0.5) * 0.2,
                bounce: options.bounce || 0
            }));
        }
    }

    createGlassShatter(x, y, count) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 8 + 4;
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed - 3;
            
            this.addParticle(new Particle(x, y, vx, vy, 'glass', {
                size: Math.random() * 12 + 6,
                color: `rgba(200, 220, 255, ${Math.random() * 0.3 + 0.7})`,
                shape: 'shard',
                life: 2,
                gravity: 0.4,
                rotationSpeed: (Math.random() - 0.5) * 0.3,
                bounce: 0.3,
                fadeRate: 0.01
            }));
        }
    }

    createSparks(x, y, count, color = '#ffff00') {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 6 + 2;
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed;
            
            this.addParticle(new Particle(x, y, vx, vy, 'spark', {
                size: Math.random() * 8 + 4,
                color: color,
                shape: 'spark',
                life: Math.random() * 0.3 + 0.2,
                gravity: 0.2,
                fadeRate: 0.05
            }));
        }
    }

    createFire(x, y, count) {
        for (let i = 0; i < count; i++) {
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.8;
            const speed = Math.random() * 3 + 2;
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed;
            
            this.addParticle(new Particle(x, y, vx, vy, 'fire', {
                size: Math.random() * 15 + 10,
                color: ['#ff4500', '#ff6600', '#ff8800', '#ffaa00'][Math.floor(Math.random() * 4)],
                shape: 'circle',
                life: Math.random() * 0.5 + 0.5,
                gravity: -0.1,
                fadeRate: 0.03,
                friction: 0.95
            }));
        }
    }

    createSmoke(x, y, count) {
        for (let i = 0; i < count; i++) {
            const angle = -Math.PI / 2 + (Math.random() - 0.5) * 0.5;
            const speed = Math.random() * 2 + 1;
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed;
            
            this.addParticle(new Particle(x, y, vx, vy, 'smoke', {
                size: Math.random() * 20 + 15,
                color: `rgba(80, 80, 80, ${Math.random() * 0.3 + 0.3})`,
                shape: 'circle',
                life: Math.random() * 1 + 1,
                gravity: -0.05,
                fadeRate: 0.01,
                friction: 0.98
            }));
        }
    }

    createSawdust(x, y, count) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 3 + 1;
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed;
            
            this.addParticle(new Particle(x, y, vx, vy, 'sawdust', {
                size: Math.random() * 4 + 2,
                color: `rgb(${139 + Math.random() * 40}, ${69 + Math.random() * 30}, 19)`,
                shape: 'square',
                life: Math.random() * 0.8 + 0.5,
                gravity: 0.2,
                fadeRate: 0.02
            }));
        }
    }

    createBlood(x, y, count) {
        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const speed = Math.random() * 4 + 2;
            const vx = Math.cos(angle) * speed;
            const vy = Math.sin(angle) * speed;
            
            this.addParticle(new Particle(x, y, vx, vy, 'blood', {
                size: Math.random() * 6 + 3,
                color: `rgb(${139 + Math.random() * 40}, 0, 0)`,
                shape: 'circle',
                life: Math.random() * 0.5 + 0.5,
                gravity: 0.4,
                fadeRate: 0.02,
                bounce: 0.1
            }));
        }
    }

    animate() {
        const currentTime = performance.now();
        const deltaTime = Math.min((currentTime - this.lastTime) / 1000, 0.1);
        this.lastTime = currentTime;

        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.particles = this.particles.filter(particle => {
            const alive = particle.update(deltaTime);
            if (alive) {
                particle.draw(this.ctx);
            }
            return alive;
        });

        requestAnimationFrame(() => this.animate());
    }
}

// Damage Layer System
class DamageLayer {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.damages = [];
    }

    addCrack(x, y, branches = 5) {
        const crack = {
            type: 'crack',
            x, y,
            branches: []
        };

        for (let i = 0; i < branches; i++) {
            const angle = (Math.PI * 2 * i) / branches + Math.random() * 0.5;
            const length = Math.random() * 60 + 40;
            const segments = [];
            
            let currentX = x;
            let currentY = y;
            let currentAngle = angle;
            
            for (let j = 0; j < 5; j++) {
                currentAngle += (Math.random() - 0.5) * 0.5;
                const segmentLength = length / 5;
                const nextX = currentX + Math.cos(currentAngle) * segmentLength;
                const nextY = currentY + Math.sin(currentAngle) * segmentLength;
                
                segments.push({ x1: currentX, y1: currentY, x2: nextX, y2: nextY });
                
                currentX = nextX;
                currentY = nextY;
            }
            
            crack.branches.push(segments);
        }

        this.damages.push(crack);
        this.render();
    }

    addBulletHole(x, y) {
        this.damages.push({
            type: 'bullethole',
            x, y,
            size: Math.random() * 8 + 12
        });
        this.render();
    }

    addBurnMark(x, y, size = 40) {
        this.damages.push({
            type: 'burn',
            x, y,
            size: size,
            intensity: Math.random() * 0.3 + 0.7
        });
        this.render();
    }

    addScorchMark(x, y, size = 60) {
        this.damages.push({
            type: 'scorch',
            x, y,
            size: size,
            intensity: Math.random() * 0.4 + 0.6
        });
        this.render();
    }

    addSawCut(x, y, angle, length = 80) {
        this.damages.push({
            type: 'sawcut',
            x, y,
            angle,
            length
        });
        this.render();
    }

    addSprayPaint(x, y, color) {
        this.damages.push({
            type: 'spray',
            x, y,
            color,
            size: Math.random() * 8 + 5
        });
        this.render();
    }

    addEatenHole(x, y, size = 30) {
        this.damages.push({
            type: 'eaten',
            x, y,
            size: size,
            depth: Math.random() * 0.3 + 0.5
        });
        this.render();
    }

    clear() {
        this.damages = [];
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    }

    render() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.damages.forEach(damage => {
            switch (damage.type) {
                case 'crack':
                    this.ctx.strokeStyle = '#000';
                    this.ctx.lineWidth = 2;
                    this.ctx.lineCap = 'round';
                    
                    damage.branches.forEach(segments => {
                        this.ctx.beginPath();
                        segments.forEach((seg, i) => {
                            if (i === 0) {
                                this.ctx.moveTo(seg.x1, seg.y1);
                            }
                            this.ctx.lineTo(seg.x2, seg.y2);
                        });
                        this.ctx.stroke();
                    });
                    break;

                case 'bullethole':
                    const gradient = this.ctx.createRadialGradient(
                        damage.x, damage.y, 0,
                        damage.x, damage.y, damage.size
                    );
                    gradient.addColorStop(0, '#000');
                    gradient.addColorStop(0.5, '#333');
                    gradient.addColorStop(1, 'transparent');
                    
                    this.ctx.fillStyle = gradient;
                    this.ctx.beginPath();
                    this.ctx.arc(damage.x, damage.y, damage.size, 0, Math.PI * 2);
                    this.ctx.fill();
                    break;

                case 'burn':
                    const burnGradient = this.ctx.createRadialGradient(
                        damage.x, damage.y, 0,
                        damage.x, damage.y, damage.size
                    );
                    burnGradient.addColorStop(0, `rgba(20, 10, 0, ${damage.intensity * 0.8})`);
                    burnGradient.addColorStop(0.4, `rgba(40, 20, 0, ${damage.intensity * 0.6})`);
                    burnGradient.addColorStop(0.7, `rgba(60, 30, 0, ${damage.intensity * 0.3})`);
                    burnGradient.addColorStop(1, 'transparent');
                    
                    this.ctx.fillStyle = burnGradient;
                    this.ctx.beginPath();
                    this.ctx.arc(damage.x, damage.y, damage.size, 0, Math.PI * 2);
                    this.ctx.fill();
                    break;

                case 'scorch':
                    const scorchGradient = this.ctx.createRadialGradient(
                        damage.x, damage.y, 0,
                        damage.x, damage.y, damage.size
                    );
                    scorchGradient.addColorStop(0, `rgba(10, 10, 10, ${damage.intensity})`);
                    scorchGradient.addColorStop(0.3, `rgba(30, 25, 20, ${damage.intensity * 0.7})`);
                    scorchGradient.addColorStop(0.6, `rgba(50, 40, 30, ${damage.intensity * 0.4})`);
                    scorchGradient.addColorStop(1, 'transparent');
                    
                    this.ctx.fillStyle = scorchGradient;
                    this.ctx.beginPath();
                    this.ctx.arc(damage.x, damage.y, damage.size, 0, Math.PI * 2);
                    this.ctx.fill();
                    break;

                case 'sawcut':
                    this.ctx.save();
                    this.ctx.translate(damage.x, damage.y);
                    this.ctx.rotate(damage.angle);
                    
                    this.ctx.strokeStyle = '#222';
                    this.ctx.lineWidth = 4;
                    this.ctx.beginPath();
                    this.ctx.moveTo(-damage.length / 2, 0);
                    this.ctx.lineTo(damage.length / 2, 0);
                    this.ctx.stroke();
                    
                    this.ctx.strokeStyle = '#111';
                    this.ctx.lineWidth = 2;
                    this.ctx.beginPath();
                    this.ctx.moveTo(-damage.length / 2, 0);
                    this.ctx.lineTo(damage.length / 2, 0);
                    this.ctx.stroke();
                    
                    this.ctx.restore();
                    break;

                case 'spray':
                    this.ctx.fillStyle = damage.color;
                    this.ctx.globalAlpha = 0.6;
                    this.ctx.beginPath();
                    this.ctx.arc(damage.x, damage.y, damage.size, 0, Math.PI * 2);
                    this.ctx.fill();
                    this.ctx.globalAlpha = 1;
                    break;

                case 'eaten':
                    // Create eaten hole with irregular edges
                    const eatenGradient = this.ctx.createRadialGradient(
                        damage.x, damage.y, 0,
                        damage.x, damage.y, damage.size
                    );
                    eatenGradient.addColorStop(0, `rgba(40, 30, 20, ${damage.depth})`);
                    eatenGradient.addColorStop(0.5, `rgba(60, 45, 30, ${damage.depth * 0.7})`);
                    eatenGradient.addColorStop(0.8, `rgba(80, 60, 40, ${damage.depth * 0.4})`);
                    eatenGradient.addColorStop(1, 'transparent');
                    
                    this.ctx.fillStyle = eatenGradient;
                    
                    // Draw irregular hole shape
                    this.ctx.beginPath();
                    const points = 8;
                    for (let i = 0; i < points; i++) {
                        const angle = (Math.PI * 2 * i) / points;
                        const radius = damage.size * (0.7 + Math.random() * 0.3);
                        const px = damage.x + Math.cos(angle) * radius;
                        const py = damage.y + Math.sin(angle) * radius;
                        
                        if (i === 0) {
                            this.ctx.moveTo(px, py);
                        } else {
                            this.ctx.lineTo(px, py);
                        }
                    }
                    this.ctx.closePath();
                    this.ctx.fill();
                    
                    // Add bite marks around the edge
                    this.ctx.strokeStyle = `rgba(30, 20, 10, ${damage.depth * 0.8})`;
                    this.ctx.lineWidth = 2;
                    for (let i = 0; i < 6; i++) {
                        const angle = Math.random() * Math.PI * 2;
                        const dist = damage.size * 0.8;
                        const biteX = damage.x + Math.cos(angle) * dist;
                        const biteY = damage.y + Math.sin(angle) * dist;
                        
                        this.ctx.beginPath();
                        this.ctx.arc(biteX, biteY, 3, 0, Math.PI * 2);
                        this.ctx.stroke();
                    }
                    break;
            }
        });
    }
}
