import React from 'react';
import AccessibleCarousel from './AccessibleCarousel';
import './index.css';

const slidesData = [
  {
    title: "Space Exploration",
    description: "Discover the mysteries of the universe and our journey to the stars."
  },
  {
    title: "Deep Ocean",
    description: "Exploring the uncharted depths of our planet's oceans."
  },
  {
    title: "Mountain Peaks",
    description: "Reaching new heights and conquering the tallest summits."
  },
  {
    title: "Urban Architecture",
    description: "Modern design and structural marvels in our cities."
  }
];

function App() {
  return (
    <div className="app-container">
      <header>
        <h1>Accessible Carousel Demo</h1>
      </header>
      <main>
        <AccessibleCarousel slides={slidesData} autoPlay={true} />
      </main>
    </div>
  );
}

export default App;
