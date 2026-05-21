# 🎨 AuraTube - Premium Multi-Theme MERN Streaming Platform

AuraTube is a next-generation, high-fidelity YouTube clone built on the MERN (MongoDB, Express, React, Node) stack. Unlike standard video streaming clones, AuraTube integrates a powerful, dynamic visual customization engine—**"The Twist"**—allowing viewers to transform the entire atmospheric design, typography, glowing boundaries, and animation rates of the interface in real time.

The system is engineered for resilience, featuring seamless offline fallback states that guarantee a fully operational experience even if the remote database cluster is temporarily sandboxed or offline.

---

## 🚀 Unique & Key Features

### 🌌 1. The Aura Customizer ("The Twist")
Transform the visual atmosphere of the streaming space instantly. Persistent browser memory (`localStorage`) stores custom configurations:
* **Midnight Classic:** Modern deep dark mode utilizing vibrant crimson red highlights.
* **Cyberpunk Neon:** Bold black layouts with energetic magenta/cyan overlays, custom CRT scanlines, and glowing card edges.
* **Nebula Dream:** Immersive cosmic violet ambient backdrops coupled with soft-glass cards and translucent sidebars.
* **Minimal Sakura:** Warm, elegant cream backgrounds styled with soft pink cherry-blossom aesthetic accents.
* **Retro Terminal:** High-nostalgia retro-hacker console mirroring an 80s green phosphor computer screen.

### 🎭 2. Typographic Customization & Speed Control
* **Dynamic Fonts:** Seamlessly switch between Modern Sans (`Inter`), Futuristic Geometric (`Orbitron`), Elegant Serif (`Lora`/`Playfair`), and Retro Monospace (`Fira Code`).
* **Animation Physics:** Dial transition rates from snappy (`0.2s`) to dreamy (`0.6s`), or completely static (`0s`) to match hardware performance.
* **Ambilight Backglow:** Immersive cinema player overlay projecting soft matching backglows behind video feeds to enhance contrast and focus.

### 🛡️ 3. Resilient Non-Blocking Core (MERN)
* **Asynchronous DB Boots:** Express starts listening immediately on port `3000`. Database handshakes execute asynchronously in the background. If DNS lookups or network issues arise, the server continues running in **Offline Fallback Mode** rather than crashing.
* **Hybrid Fallback Feed:** When backend APIs are unreachable, the frontend dynamically loads pre-seeded mock records (e.g. Lofi Girl, Marques Brownlee reviews, synthwave drives) so the interface remains fully operational.
* **Automatic Database Seeding:** If the MongoDB collection is empty on initial startup, the backend automatically populates database records with high-fidelity seed streams linked to a secure default Seeder profile.

### 👤 4. Secured Identity Modals & Stream Publishing
* **Dual-state Auth Panel:** Translucent modal facilitating username/email login and signup with drag-and-drop file inputs (avatar and cover banners) featuring live image previews.
* **Multipart Cloudinary Processing:** Uploads avatars and cover assets to the cloud, securing sessions via standard HTTP-only cookie-based tokens.
* **Stream Publisher:** Publish YouTube URLs or direct IDs, automatically downloading high-resolution YouTube thumbnails in the database while categorizing feeds.

---

## 🛠️ Tech Stack & Technologies Used

### Frontend (Client-side)
* **Core:** React 18, Vite (Fast Hot Module Replacement)
* **Styling:** Vanilla CSS (Advanced properties, keyframe physics, glassmorphic shadows, HSL color tokens)
* **Icons:** Lucide React icons library

### Backend (Server-side)
* **Runtime:** Node.js, Express 5.x
* **Database:** MongoDB Atlas, Mongoose ODM
* **Security:** JWT (JSON Web Tokens) with dual-cookie encryption, Bcrypt (Password hashing)
* **Uploads:** Multer (Local storage pipelines), Cloudinary (Cloud asset delivery)

---

## 📂 Detailed Project Structure

```text
Youtube_Clone/
├── package.json                   # Backend dependencies & boot scripts
├── .env                           # MongoDB & Cloudinary configuration tokens
├── src/                           # Backend Application Source
│   ├── index.js                   # Server entry point (non-blocking DB connect)
│   ├── app.js                     # Express configurations, CORS, & error middlewares
│   ├── DB/
│   │   └── connectDB.js           # MongoDB connection helper (asynchronous throws)
│   ├── models/
│   │   ├── user.model.js          # User schema (bcrypt hashing, JWT generations)
│   │   └── video.model.js         # Video schema (with categories & comment arrays)
│   ├── controllers/
│   │   ├── user.controller.js     # Registrations, logins, sessions, and profile filters
│   │   └── video.controller.js    # CRUD video listings, views counters, & comments
│   └── routes/
│       ├── user.routes.js         # Secured user session & registration routers
│       └── video.routes.js        # Authenticated streams & commenting routers
│
└── frontend/                      # Client Application Workspace
    ├── package.json               # Frontend boot dependencies
    ├── index.html                 # Document template & SEO metadata
    └── src/
        ├── App.jsx                # Layout controller, session checks, and modal mounts
        ├── index.css              # Custom scrollbars, glass aesthetics, and theme engines
        ├── components/
        │   ├── Navbar.jsx         # Custom logo, search auto-suggest, and user dropdowns
        │   ├── Sidebar.jsx        # Navigation icons and collapsed sidebar triggers
        │   ├── ThemeSelector.jsx  # Customization controls ("The Twist")
        │   ├── AuthModal.jsx      # Glassmorphic registration & login form
        │   └── UploadModal.jsx    # YouTube ID & metadata publisher modal
        ├── pages/
        │   ├── Home.jsx           # horizontalcategory scrolls & feed grids
        │   └── VideoPlayer.jsx    # Cinematic player, database comments, & side recommendations
        └── utils/
            └── api.js             # Unified fetcher client & response normalization
```

---

## ⚙️ Quick Installation & Setup

### 1. Prerequisites
* Install [Node.js](https://nodejs.org/) (v18+ recommended)
* A [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster URL

### 2. Configure Environment variables
Create a `.env` file in the **root** folder:
```env
PORT=3000
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net
CORS_ORIGIN=*
ACCESS_TOKEN_SECRET=your_super_long_custom_access_secret_key_string
ACCESS_TOKEN_EXPIRY=1d
REFRESH_TOKEN_SECRET=your_super_long_custom_refresh_secret_key_string
REFRESH_TOKEN_EXPIRY=10d
CLOUDINARY_CLOUD_NAME=your_cloudinary_name
CLOUDINARY_API_KEY=your_cloudinary_key
CLOUDINARY_API_SECRET=your_cloudinary_secret
```

### 3. Launch Backend Server
From the root directory, run:
```bash
# Install backend dependencies
npm install

# Start Nodemon backend development server
npm run dev
```

### 4. Launch Frontend Client
From the **root** directory, open another terminal window and run:
```bash
# Navigate to frontend folder
cd frontend

# Install frontend dependencies
npm install

# Boot Vite client server
npm run dev
```
Open [http://localhost:5173/](http://localhost:5173/) to explore the platform.

---

## 🔮 Future Goals

* **1. Custom Playlists & Watch Later:** Let registered users create custom playlists, bookmark streams, and save favorites directly to their MongoDB user profile.
* **2. WebRTC Live Streaming:** Incorporate streaming modules where creators can go live directly from their webcam using AuraTube interfaces.
* **3. Custom Shaders & Visualizers:** Add dynamic webgl audio visualizers that pulsate based on the sound frequencies of active music feeds.
* **4. Creator Studio Dashboard:** Deliver analytical graphs tracking creator uploads, views counts, subscriber trends, and comment stats.
