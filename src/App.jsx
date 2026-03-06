import { useState } from 'react'
import './App.css'

function App() {
  const [videoLoaded, setVideoLoaded] = useState(false);

  // Replace with your WhatsApp number (include country code, e.g., 971501234567 for UAE)
  const whatsappNumber = "+923224254146";
  const message = "Hi! I would like to book a ride in Dubai.";

  const handleBookRide = () => {
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="landing-page">
      {/* Loading Spinner */}
      {!videoLoaded && (
        <div className="video-loader">
          <div className="spinner"></div>
          <p>Loading Experience...</p>
        </div>
      )}

      {/* Video Background */}
      <video
        className="video-background"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        onLoadedData={() => setVideoLoaded(true)}
      >
        <source src="/dubai-luxury.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* Dark Overlay for better text visibility */}
      <div className="overlay"></div>

      {/* Content */}
      <div className="content">
        <h1 className="main-title">Experience Luxury</h1>
        <p className="subtitle">Premium Rides Through Dubai's Finest Roads</p>
        <button className="book-ride-btn" onClick={handleBookRide}>
          Book a Ride
        </button>
      </div>
    </div>
  )
}

export default App
