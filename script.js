let currentTool = 'hammer';
const effectsCanvas = document.getElementById('effectsCanvas');
const damageCanvas = document.getElementById('damageCanvas');
const desktop = document.getElementById('desktop');
let isMouseDown = false;
let lastX = 0, lastY = 0;
let lastToolUseTime = 0;

// Initialize systems
const particleSystem = new ParticleSystem(effectsCanvas);
const damageLayer = new DamageLayer(damageCanvas);

// Audio Context
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Setup canvases
function resizeCanvases() {
    effectsCanvas.width = window.innerWidth;
    effectsCanvas.height = window.innerHeight - 70;
    damageCanvas.width = window.innerWidth;
    damageCanvas.height = window.innerHeight - 70;
    damageLayer.render();
}
resizeCanvases();
window.addEventListener('resize', resizeCanvases);

// Tool selection
document.querySelectorAll('.tool-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tool-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentTool = btn.dataset.tool;
        document.body.className = 'cursor-' + currentTool;
    });
});

document.body.className = 'cursor-hammer';

// Enhanced Sound System
const sounds = {
    hammer: () => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.setValueAtTime(180, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, audioCtx.currentTime + 0.15);
        osc.type = 'square';
        
        filter.type = 'lowpass';
        filter.frequency.value = 800;
        
        gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
    },
    
    chainsaw: () => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.value = 70 + Math.random() * 50;
        osc.type = 'sawtooth';
        filter.type = 'lowpass';
        filter.frequency.value = 600 + Math.random() * 200;
        
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.08);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.08);
    },
    
    gunshot: () => {
        const bufferSize = audioCtx.sampleRate * 0.15;
        const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            data[i] = (Math.random() * 2 - 1) * Math.exp(-i / (bufferSize * 0.08));
        }
        
        const source = audioCtx.createBufferSource();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        
        source.buffer = buffer;
        source.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        
        filter.type = 'lowpass';
        filter.frequency.value = 1200;
        gain.gain.value = 0.4;
        
        source.start();
    },
    
    fire: () => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.value = 80 + Math.random() * 120;
        osc.type = 'sawtooth';
        filter.type = 'bandpass';
        filter.frequency.value = 800 + Math.random() * 400;
        filter.Q.value = 0.5;
        
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.15);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.15);
    },
    
    lightning: () => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        const filter = audioCtx.createBiquadFilter();
        
        osc.connect(filter);
        filter.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.setValueAtTime(1200, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.4);
        osc.type = 'square';
        
        filter.type = 'lowpass';
        filter.frequency.setValueAtTime(2000, audioCtx.currentTime);
        filter.frequency.exponentialRampToValueAtTime(200, audioCtx.currentTime + 0.4);
        
        gain.gain.setValueAtTime(0.3, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.4);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.4);
    },
    
    stamp: () => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.setValueAtTime(250, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.08);
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0.4, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.12);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.12);
    },
    
    spray: () => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.value = 2500 + Math.random() * 1500;
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.04);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.04);
    },
    
    eraser: () => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        
        osc.frequency.setValueAtTime(400, audioCtx.currentTime);
        osc.frequency.linearRampToValueAtTime(200, audioCtx.currentTime + 0.3);
        osc.type = 'sine';
        
        gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.01, audioCtx.currentTime + 0.3);
        
        osc.start();
        osc.stop(audioCtx.currentTime + 0.3);
    }
};

// Damage system
function damageElement(element, amount) {
    if (!element) return false;
    
    let health = parseInt(element.dataset.health) || 100;
    health -= amount;
    element.dataset.health = health;
    
    if (health <= 0) {
        element.classList.add('destroyed');
        const rect = element.getBoundingClientRect();
        particleSystem.createExplosion(
            rect.left + rect.width / 2,
            rect.top + rect.height / 2 - 70,
            30,
            { speed: 8, size: 12, bounce: 0.4 }
        );
        setTimeout(() => element.remove(), 500);
        return true;
    }
    
    element.style.opacity = Math.max(0.2, health / 100);
    return false;
}

// Tool Effects
const tools = {
    hammer: (x, y, target) => {
        sounds.hammer();
        
        // Create massive shatter effect
        damageLayer.addCrack(x, y - 70, 8);
        particleSystem.createGlassShatter(x, y - 70, 25);
        
        if (target) {
            target.classList.add('shaking');
            setTimeout(() => target.classList.remove('shaking'), 300);
            damageElement(target, 25);
        }
        
        // Screen shake
        desktop.style.transform = 'translate(5px, 5px)';
        setTimeout(() => desktop.style.transform = 'translate(-5px, -5px)', 50);
        setTimeout(() => desktop.style.transform = '', 100);
    },
    
    chainsaw: (x, y, target) => {
        const now = Date.now();
        if (now - lastToolUseTime > 50) {
            sounds.chainsaw();
            lastToolUseTime = now;
        }
        
        // Create saw cut mark
        const angle = Math.atan2(y - lastY, x - lastX);
        damageLayer.addSawCut(x, y - 70, angle, 100);
        
        // Sawdust particles
        particleSystem.createSawdust(x, y - 70, 8);
        
        if (target) {
            damageElement(target, 4);
            target.style.transform = `rotate(${Math.random() * 6 - 3}deg)`;
        }
    },
    
    gun: (x, y, target) => {
        sounds.gunshot();
        
        // Bullet hole
        damageLayer.addBulletHole(x, y - 70);
        
        // Muzzle flash and sparks
        particleSystem.createSparks(x, y - 70, 15, '#ffaa00');
        particleSystem.createBlood(x, y - 70, 12);
        
        if (target) {
            damageElement(target, 15);
            
            const rect = target.getBoundingClientRect();
            const pushAngle = Math.atan2(rect.top + rect.height / 2 - y, rect.left + rect.width / 2 - x);
            target.style.transform = `translate(${Math.cos(pushAngle) * 8}px, ${Math.sin(pushAngle) * 8}px)`;
            setTimeout(() => target.style.transform = '', 100);
        }
    },
    
    flamethrower: (x, y, target) => {
        const now = Date.now();
        if (now - lastToolUseTime > 80) {
            sounds.fire();
            lastToolUseTime = now;
        }
        
        // Fire particles
        particleSystem.createFire(x, y - 70, 8);
        
        // Smoke
        if (Math.random() > 0.6) {
            particleSystem.createSmoke(x, y - 70, 3);
        }
        
        // Burn marks on surface
        if (Math.random() > 0.7) {
            damageLayer.addBurnMark(x, y - 70, Math.random() * 30 + 30);
        }
        
        if (target) {
            target.classList.add('burning');
            damageElement(target, 6);
        }
    },
    
    termites: (x, y, target) => {
        // Create termite swarm
        for (let i = 0; i < 15; i++) {
            setTimeout(() => {
                const termite = document.createElement('div');
                termite.className = 'termite';
                termite.textContent = ['🐛', '🐜', '🪲'][Math.floor(Math.random() * 3)];
                termite.style.left = x + 'px';
                termite.style.top = y + 'px';
                
                const tx = Math.random() * 400 - 200;
                const ty = Math.random() * 400 - 200;
                termite.style.setProperty('--tx', tx + 'px');
                termite.style.setProperty('--ty', ty + 'px');
                
                desktop.appendChild(termite);
                setTimeout(() => termite.remove(), 3000);
            }, i * 80);
        }
        
        // Create eaten holes in the area immediately
        for (let i = 0; i < 8; i++) {
            setTimeout(() => {
                const offsetX = (Math.random() - 0.5) * 100;
                const offsetY = (Math.random() - 0.5) * 100;
                const holeSize = Math.random() * 25 + 20;
                damageLayer.addEatenHole(x + offsetX, y - 70 + offsetY, holeSize);
            }, i * 400);
        }
        
        if (target) {
            // Create eaten holes on target over time
            for (let i = 0; i < 6; i++) {
                setTimeout(() => {
                    const rect = target.getBoundingClientRect();
                    const holeX = rect.left + Math.random() * rect.width;
                    const holeY = rect.top + Math.random() * rect.height;
                    const holeSize = Math.random() * 35 + 25;
                    
                    damageLayer.addEatenHole(holeX, holeY - 70, holeSize);
                    
                    // Also create sawdust-like particles for eating effect
                    particleSystem.createSawdust(holeX, holeY - 70, 5);
                }, i * 500);
            }
            
            setTimeout(() => damageElement(target, 35), 2500);
        }
    },
    
    stamp: (x, y, target) => {
        sounds.stamp();
        
        // Create stamp mark
        const stamp = document.createElement('div');
        stamp.className = 'stamp-mark';
        const texts = ['DENIED', 'REJECTED', 'VOID', 'DESTROYED', 'FAILED', 'CANCELED'];
        stamp.textContent = texts[Math.floor(Math.random() * texts.length)];
        stamp.style.left = (x - 30) + 'px';
        stamp.style.top = (y - 30) + 'px';
        stamp.style.transform = `rotate(${Math.random() * 60 - 30}deg)`;
        desktop.appendChild(stamp);
        
        if (target) {
            target.classList.add('shaking');
            setTimeout(() => target.classList.remove('shaking'), 300);
            damageElement(target, 20);
        }
    },
    
    spray: (x, y, target) => {
        const now = Date.now();
        if (now - lastToolUseTime > 30) {
            sounds.spray();
            lastToolUseTime = now;
        }
        
        // Spray paint particles
        const hue = (Date.now() / 10) % 360;
        const color = `hsla(${hue}, 80%, 60%, 0.7)`;
        
        for (let i = 0; i < 6; i++) {
            const angle = Math.atan2(y - lastY, x - lastX) + (Math.random() - 0.5) * 0.8;
            const distance = Math.random() * 30 + 10;
            const px = x + Math.cos(angle) * distance;
            const py = y + Math.sin(angle) * distance;
            
            damageLayer.addSprayPaint(px, py - 70, color);
        }
    },
    
    lightning: (x, y, target) => {
        sounds.lightning();
        
        // Draw lightning bolt
        const ctx = effectsCanvas.getContext('2d');
        ctx.save();
        ctx.strokeStyle = '#ffff00';
        ctx.lineWidth = 5;
        ctx.shadowBlur = 25;
        ctx.shadowColor = '#ffff00';
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        
        ctx.beginPath();
        ctx.moveTo(x, 0);
        
        let currentX = x;
        let currentY = 0;
        const targetY = y - 70;
        
        while (currentY < targetY) {
            currentX += (Math.random() - 0.5) * 80;
            currentY += Math.random() * 50 + 30;
            ctx.lineTo(currentX, Math.min(currentY, targetY));
        }
        
        ctx.stroke();
        ctx.restore();
        
        setTimeout(() => {
            ctx.clearRect(0, 0, effectsCanvas.width, effectsCanvas.height);
        }, 150);
        
        // Scorch mark
        damageLayer.addScorchMark(x, y - 70, 80);
        
        // Electric sparks
        particleSystem.createSparks(x, y - 70, 30, '#ffff00');
        
        // Screen flash
        desktop.style.filter = 'brightness(3)';
        setTimeout(() => desktop.style.filter = 'brightness(1.5)', 50);
        setTimeout(() => desktop.style.filter = '', 100);
        
        if (target) {
            target.classList.add('shaking');
            setTimeout(() => target.classList.remove('shaking'), 400);
            damageElement(target, 45);
        }
    },
    
    eraser: (x, y, target) => {
        sounds.eraser();
        
        // Clean area - remove damage marks in radius
        const cleanRadius = 80;
        damageLayer.damages = damageLayer.damages.filter(damage => {
            const dx = damage.x - (x);
            const dy = damage.y - (y - 70);
            const distance = Math.sqrt(dx * dx + dy * dy);
            return distance > cleanRadius;
        });
        damageLayer.render();
        
        // Remove particles in area
        const particles = desktop.querySelectorAll('.bullet-hole, .eaten-hole, .stamp-mark, .spray-particle, .termite');
        particles.forEach(p => {
            const rect = p.getBoundingClientRect();
            const px = rect.left + rect.width / 2;
            const py = rect.top + rect.height / 2;
            const dx = px - x;
            const dy = py - y;
            const distance = Math.sqrt(dx * dx + dy * dy);
            
            if (distance < cleanRadius) {
                p.style.transition = 'opacity 0.3s';
                p.style.opacity = '0';
                setTimeout(() => p.remove(), 300);
            }
        });
        
        // Visual cleaning effect
        const ctx = effectsCanvas.getContext('2d');
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.beginPath();
        ctx.arc(x, y - 70, cleanRadius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        
        setTimeout(() => {
            ctx.clearRect(x - cleanRadius, y - 70 - cleanRadius, cleanRadius * 2, cleanRadius * 2);
        }, 200);
        
        // Restore health to target
        if (target) {
            let health = parseInt(target.dataset.health) || 100;
            health = Math.min(100, health + 50);
            target.dataset.health = health;
            target.style.opacity = Math.max(0.2, health / 100);
            target.classList.remove('burning');
        }
    }
};

// Mouse events
desktop.addEventListener('mousedown', (e) => {
    isMouseDown = true;
    const x = e.clientX;
    const y = e.clientY;
    lastX = x;
    lastY = y;
    const target = e.target.closest('.window, .icon');
    
    if (tools[currentTool]) {
        tools[currentTool](x, y, target);
    }
});

document.addEventListener('mouseup', () => {
    isMouseDown = false;
});

desktop.addEventListener('mousemove', (e) => {
    const x = e.clientX;
    const y = e.clientY;
    
    if (isMouseDown) {
        const target = e.target.closest('.window, .icon');
        
        if (['chainsaw', 'spray', 'flamethrower', 'eraser'].includes(currentTool)) {
            tools[currentTool](x, y, target);
        }
    }
    
    lastX = x;
    lastY = y;
});

// Reset button
document.getElementById('resetBtn').addEventListener('click', () => {
    // Clear all damage
    damageLayer.clear();
    
    // Clear all particles
    particleSystem.particles = [];
    
    // Remove all dynamic elements
    desktop.querySelectorAll('.bullet-hole, .eaten-hole, .stamp-mark, .spray-particle, .termite, .explosion, .debris').forEach(el => el.remove());
    
    // Reset all windows and icons
    desktop.querySelectorAll('.window, .icon').forEach(el => {
        el.dataset.health = 100;
        el.style.opacity = 1;
        el.style.transform = '';
        el.classList.remove('burning', 'shaking', 'destroyed');
    });
    
    // Clear canvases
    effectsCanvas.getContext('2d').clearRect(0, 0, effectsCanvas.width, effectsCanvas.height);
    damageCanvas.getContext('2d').clearRect(0, 0, damageCanvas.width, damageCanvas.height);
    
    desktop.style.filter = '';
    desktop.style.transform = '';
});
