# Weatherly

Weatherly is a responsive weather dashboard built with React and Vite. It displays live weather information for several popular cities in Nepal in a clean, easy-to-use interface.

## Features

- Live weather data from the OpenWeatherMap API
- City selection for Kathmandu, Pokhara, Manang, Jumla, and Bhaktapur
- Current temperature, feels-like temperature, daily high and low
- Humidity, wind speed, pressure, and visibility
- Sunrise and sunset times with a daylight progress indicator
- Weather-specific colors and icons
- Celsius and Fahrenheit modes
- Light and dark themes
- Helpful weather tips based on conditions and temperature
- Loading and error states
- Responsive navigation and layout for mobile, tablet, and desktop
- Separate Home, About, and Contact sections

## What I Built

- Set up a React application with Vite
- Built reusable navigation and page components
- Added weather data fetching with Axios
- Used React state and effects to update weather when the city or unit changes
- Added city shortcuts and a Celsius/Fahrenheit control
- Stored the selected temperature unit and theme preference in local storage
- Created weather-based hero card styles and a sunlight progress panel
- Designed responsive cards, navigation, controls, and forms using CSS
- Added loading, API error, and empty-state feedback
- Built an About page that explains the app and its features
- Built a client-side Contact form with required fields and a success message
- Added accessibility attributes such as navigation labels, live regions, and progressbar roles

## Technologies

- React 19
- Vite
- React Router DOM
- Axios
- OpenWeatherMap API
- CSS
- JavaScript
- ESLint

## Getting Started

### Prerequisites

- Node.js
- npm

### Installation

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd weatherapp
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   Create a `.env.local` file in the project root and add:

   ```env
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

   ```bash
   npm run dev
   ```

4. Open the local URL shown in the terminal, usually `http://localhost:5173`.

## Available Scripts

```bash
npm run dev      # Start the Vite development server
npm run build    # Create a production build
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## Project Structure

```text
weatherapp/
├── public/          # Public assets
├── src/
│   ├── assets/      # Images and SVG assets
│   ├── About.jsx    # About page content
│   ├── App.css      # Application styles
│   ├── App.jsx      # Main app and page state
│   ├── Contact.jsx  # Contact form
│   ├── Home.jsx     # Weather dashboard and API integration
│   ├── Navbar.jsx   # Navigation and theme switcher
│   ├── index.css    # Base styles
│   └── main.jsx     # React entry point
├── index.html
└── package.json
```

## API

The app uses the OpenWeatherMap Current Weather API. Weather requests require a valid OpenWeatherMap API key. The key should be kept private where possible and not published in public repositories.

## Contact Form

The Contact form currently displays a success message in the browser. It does not send messages to a server or external service yet.