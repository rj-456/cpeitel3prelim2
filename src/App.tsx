import { useState } from 'react';
import './App.css';
import { skillList } from './data'; 

function App() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);

  const currentItem = skillList[currentIndex];

  const handleNext = (): void => {
    if (currentIndex === skillList.length - 1) {
      setCurrentIndex(0);
    } else {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const handleBack = (): void => {
    if (currentIndex === 0) {
      setCurrentIndex(skillList.length - 1);
    } else {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="app-container">
      {}
      <div className="card">
        <h1>10 Things that Require Zero Talent</h1>
        <p className="subtitle">by Rancis Santos</p>

        <img 
          src={currentItem.url} 
          alt={currentItem.alt} 
          className="skill-image" 
        />
        
        <h2>{currentItem.thing}</h2>
        <p className="description">{currentItem.detail}</p>

        <div className="button-group">
          <button onClick={handleBack} className="nav-btn">
            BACK
          </button>
          <button onClick={handleNext} className="nav-btn">
            NEXT
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;