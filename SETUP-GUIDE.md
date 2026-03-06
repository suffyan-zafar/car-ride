# Luxury Ride Booking - Dubai

A stunning landing page for a luxury car service in Dubai with a video background and WhatsApp booking integration.

## Features

- Full-screen video background of luxury cars in Dubai
- Attractive gold-themed design
- WhatsApp direct booking button
- Fully responsive for mobile and desktop
- Smooth animations and hover effects

## Setup Instructions

### 1. Install Dependencies

The dependencies are already installed, but if you need to reinstall:

```bash
npm install
```

### 2. Add Your Background Video

You need to add a video file named `dubai-luxury.mp4` to the `public` folder:

1. Download a luxury car video (see suggestions below)
2. Rename it to `dubai-luxury.mp4`
3. Place it in the `public` folder: `luxury-ride-booking/public/dubai-luxury.mp4`

#### Where to Get Free Videos:

- **Pexels**: https://www.pexels.com/search/videos/dubai%20luxury%20car/
- **Pixabay**: https://pixabay.com/videos/search/luxury%20car/
- **Videvo**: https://www.videvo.net/

**Recommended search terms:**
- "Dubai luxury car"
- "Dubai road driving"
- "Luxury car driving"
- "Dubai night drive"

**Tips for choosing a video:**
- Keep it under 20MB for faster loading
- Resolution: 1920x1080 (Full HD) is ideal
- Format: MP4 (H.264 codec)
- Duration: 10-30 seconds is perfect for a loop

### 3. Configure Your WhatsApp Number

Open `src/App.jsx` and replace `YOUR_WHATSAPP_NUMBER` with your actual WhatsApp number:

```javascript
const whatsappNumber = "971501234567"; // Replace with your number
```

**Important:**
- Include country code (e.g., 971 for UAE)
- Remove any spaces, dashes, or plus signs
- Example: If your number is +971 50 123 4567, use: "971501234567"

### 4. Run the Development Server

```bash
npm run dev
```

The app will open at http://localhost:5173

### 5. Build for Production

When ready to deploy:

```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## Customization

### Change the Text

Edit the text in `src/App.jsx`:

```javascript
<h1 className="main-title">Experience Luxury</h1>
<p className="subtitle">Premium Rides Through Dubai's Finest Roads</p>
```

### Change the WhatsApp Message

Edit the default message in `src/App.jsx`:

```javascript
const message = "Hi! I would like to book a luxury ride in Dubai.";
```

### Modify Colors

The main colors are in `src/App.css`. The gold gradient can be changed:

```css
background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
```

## Technologies Used

- React 18
- Vite
- CSS3 with animations
- WhatsApp Business API

## License

Free to use for personal and commercial projects.
