# Kumpatla Charan Teja - 3D Portfolio Website
**Design Theme**: "Cyber-Obsidian Aurora"  
**Built With**: React 18, Vite, Three.js (@react-three/fiber, @react-three/drei), GSAP, Framer Motion, Lenis, Tailwind CSS

---

## 🚀 Quick Start (Run Locally)

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173/](http://localhost:5173/) (or the port Vite outputs in your terminal) in your browser.

3. **Build for Production**:
   ```bash
   npm run build
   ```
   The optimized production bundle will be generated in the `dist/` directory.

---

## 📁 Project Structure

```
c:/Users/hp/Downloads/virat/
├── public/
│   └── assets/
│       ├── profile.jpg                 # Charan's profile picture
│       └── Charan_Teja_Resume.pdf      # Charan's verified PDF resume
├── src/
│   ├── components/
│   │   ├── 3d/
│   │   │   ├── BackgroundCanvas.jsx    # Persistent 3D Three.js canvas (Star dust + morphing icosahedron)
│   │   │   ├── HeroScene.jsx           # Hero 3D interactive centerpiece (Glass sphere + quantum rings)
│   │   │   ├── SkillGalaxy.jsx         # 3D orbiting skill sphere with draggable rotation
│   │   │   └── ContactScene.jsx        # 3D floating communication beacon
│   │   ├── ui/
│   │   │   ├── CustomCursor.jsx        # Glowing dot + trailing aura ring
│   │   │   ├── LoadingScreen.jsx       # 3D rotating wireframe emblem with percentage counter
│   │   │   ├── Navbar.jsx              # Floating glass pill navbar with scroll progress indicator
│   │   │   ├── SocialIcons.jsx         # Custom SVG icons for GitHub and LinkedIn
│   │   │   └── TiltCard.jsx            # 3D perspective tilt container with cursor glare
│   │   ├── About.jsx                   # Holographic photo card, word-by-word reveal, verified stats
│   │   ├── Achievements.jsx            # Honors, TCS CodeVita rank, and Cisco certifications
│   │   ├── Contact.jsx                 # Glassmorphism form, working transmission, click-to-email/call
│   │   ├── Education.jsx               # B.Tech at KIET (AI specialization), CGPA 7.79/10
│   │   ├── Experience.jsx              # 3D vertical timeline (KHUB Team Lead & Junior Dev, RCTS Lab)
│   │   ├── Hero.jsx                    # Large name reveal, rotating roles, CTAs, 3D photo overlay
│   │   ├── Projects.jsx                # 3D cards with modals (Local AI Assistant, ProxMeet, Hand Gesture)
│   │   ├── ResumeSection.jsx           # 3D document card, one-click download, and inline PDF viewer
│   │   └── SmoothScrollProvider.jsx    # Lenis smooth scrolling integration
│   ├── data.js                         # Single source of truth for all content and links
│   ├── App.jsx                         # Main application layout
│   ├── index.css                       # Cyber-Obsidian design system & typography tokens
│   └── main.jsx                        # React root entry
├── index.html                          # SEO meta tags, Google Fonts (Space Grotesk, Inter, JetBrains Mono)
├── tailwind.config.js                  # Custom palette, animations & glow utilities
├── vite.config.js                      # Vite bundler configuration
└── package.json                        # Dependencies and scripts
```

---

## 🛠️ How to Replace Photo, Resume & Social Links

All resume data, social URLs, and project links are centralized in a single file:  
`src/data.js`

1. **Profile Picture**:
   - Simply drop your new image into `public/assets/profile.jpg` (or change the path in `src/data.js`).
2. **Resume PDF**:
   - Place your new PDF file into `public/assets/Charan_Teja_Resume.pdf`.
3. **LinkedIn & GitHub URLs**:
   - Open `src/data.js` and modify:
     ```js
     githubUrl: "https://github.com/your-username",
     linkedinUrl: "https://linkedin.com/in/your-username",
     ```
4. **Email & Phone**:
   - Update `email` and `phone` in `src/data.js`.

---

## 🌐 Deployment Instructions

### Deploy to Vercel
1. Install the Vercel CLI or link with GitHub:
   ```bash
   npm i -g vercel
   vercel
   ```
2. Or push to your GitHub repo, import the project in the [Vercel Dashboard](https://vercel.com/), and click **Deploy**. Vercel will automatically detect Vite and run `npm run build`.

### Deploy to Netlify
1. Connect your repository to [Netlify](https://www.netlify.com/).
2. Set the Build Command: `npm run build`
3. Set the Publish Directory: `dist`
4. Click **Deploy Site**.
