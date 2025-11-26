# 🔨 Desktop Destroyer - Advanced Edition

I just "Vibe-coded" this project, just for testing how Kiro IDE works. Just a fun project......
A nostalgic recreation of the classic Windows Desktop Destroyer game from the 2000s, built with modern web technologies. Destroy your virtual desktop with 9 unique and satisfying tools!

## 🎮 [Play Now]([https://tsk-krish.github.io/desktop-destroyer](https://tsk-krish.github.io/desktop_destroyer/))


## ✨ Features

### 9 Destructive Tools

- **🔨 Hammer** - Smash with radiating cracks and flying glass shards
- **🪚 Chainsaw** - Cut through with permanent saw marks and sawdust
- **🔫 Machine Gun** - Shoot bullet holes with muzzle flash and impact
- **🔥 Flamethrower** - Burn with fire particles and permanent scorch marks
- **🐛 Termites** - Release swarms that eat holes in the surface
- **📌 Stamp** - Mark with "DENIED", "REJECTED", "VOID" stamps
- **🎨 Spray Paint** - Paint with rainbow colors
- **⚡ Lightning** - Strike with electric bolts and massive damage
- **🧽 Eraser** - Clean and restore damaged areas

### Advanced Effects

- **Particle System** - Physics-based particles with gravity, friction, and bounce
- **Permanent Damage** - Cracks, burns, bullet holes, and spray paint persist
- **Realistic Sounds** - Web Audio API generated sound effects for each tool
- **Health System** - Elements take damage and show visual feedback
- **Screen Shake** - Impact effects for powerful tools
- **Dual Canvas Layers** - Separate layers for particles and permanent damage

## 🚀 Getting Started

### Play Online

Simply visit the [live demo](https://tsk-krish.github.io/desktop-destroyer) and start destroying!

### Run Locally

1. Clone the repository:
```bash
git clone https://github.com/TSK-KRISH/desktop-destroyer.git
cd desktop-destroyer
```

2. Open `index.html` in your browser:
```bash
# On Windows
start index.html

# On macOS
open index.html

# On Linux
xdg-open index.html
```

Or use a local server:
```bash
# Python 3
python -m http.server 8000

# Node.js (with http-server)
npx http-server
```

Then visit `http://localhost:8000`

## 🎯 How to Play

1. **Select a tool** from the toolbar at the top
2. **Click or drag** on the desktop to use the tool
3. **Hold and drag** for continuous effects (chainsaw, flamethrower, spray paint, eraser)
4. **Click Reset** to restore everything

## 🛠️ Technologies Used

- **HTML5 Canvas** - For advanced particle effects and damage rendering
- **Vanilla JavaScript** - No frameworks, pure performance
- **Web Audio API** - Dynamic sound generation
- **CSS3 Animations** - Smooth visual effects

## 📁 Project Structure

```
desktop-destroyer/
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── script.js           # Main game logic and tool effects
├── particles.js        # Particle system and damage layer
└── README.md           # This file
```

## 🎨 Customization

You can easily customize the game by modifying:

- **Tools**: Edit the `tools` object in `script.js`
- **Particles**: Modify the `Particle` class in `particles.js`
- **Sounds**: Adjust the `sounds` object in `script.js`
- **Desktop Elements**: Add more windows/icons in `index.html`

## 🤝 Contributing

Contributions are welcome! Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Inspired by the classic Windows Desktop Destroyer game from the 2000s
- Built with nostalgia and modern web technologies

## 🐛 Known Issues

- Performance may vary on older devices
- Some effects may not work on mobile browsers

## 📧 Contact

Have questions or suggestions? Feel free to open an issue!

---

Made with ❤️ and a lot of destruction
