MotoSeek - Live Motorcycle Database

MotoSeek is a modern, responsive web application that allows users to discover, search, and view detailed specifications for over 20,000 motorcycles. It features a "Carbon & Steel" aesthetic and integrates with public APIs to fetch real-time data and images.

🚀 Features

Live Global Search: Search for any motorcycle model (e.g., "Ducati Panigale", "Honda CBR") and fetch real-time specs.

Dynamic Image Fetching: Automatically pulls high-quality images from Wikipedia/Wikimedia based on the bike model.

Hybrid Mode:

Demo Mode: Works out-of-the-box with a curated list of featured bikes.

Live Mode: Connects to the API-Ninjas database for unlimited search results.

Interactive Modal: View detailed specs (Power, Engine, Weight, Top Speed) in a sleek pop-up.

Responsive Design: Fully functional on desktop, tablet, and mobile devices.

🛠️ Tech Stack

HTML5: Semantic structure.

CSS3: Custom variables, Flexbox/Grid, Glassmorphism, and Animations.

JavaScript (ES6+): Async/Await for API fetching, DOM manipulation, and LocalStorage for settings.

APIs:

API-Ninjas Motorcycles API (for specs).

Wikimedia API (for images).

📂 Project Structure

/MotoSeek
├── index.html      # Main HTML structure
├── style.css       # Styling, animations, and responsive layout
├── script.js       # Logic for APIs, search, and UI interaction
└── README.md       # Project documentation


⚙️ Setup & Installation

Download the files: Ensure index.html, style.css, and script.js are in the same folder.

Open index.html: You can double-click the file to open it in any modern web browser (Chrome, Firefox, Edge).

Optional (VS Code Live Server): For the best experience, open the folder in VS Code and use the "Live Server" extension to run it.

🔑 API Configuration (How to go Live)

By default, the app runs in Demo Mode using a mock database. To enable full searching capabilities:

Go to API-Ninjas and sign up for a free account.

Navigate to your dashboard to view your API Key.

Open MotoSeek in your browser.

Click the "Key Icon / Demo Mode" button in the top navigation bar.

Paste your API Key into the input field and click "Save & Connect".

The status will change to "Live Data Active," and you can now search for any bike!

📝 License

Free to use for personal and educational purposes.
