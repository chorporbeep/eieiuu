import React, { useRef, useState } from 'react';
import './ValentineCard.css';

export default function ValentineCard() {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleAudioEnd = () => {
    setIsPlaying(false);
  };
  <img 
  src="https://i.ibb.co/C5GwGZT/cat.png" 
  alt="Cat with flowers" 
  className="cat-image"
/>
  return (
    <div className="valentine-container">
      <audio 
        ref={audioRef} 
        loop
        onEnded={handleAudioEnd}
      >
        <source src="\Users\User\Downloads\Daft Punk - Something About Us (Official Audio).mp3" type="audio/mpeg" />
        Your browser does not support the audio element.
      </audio>

      <div className="card-content">
        <h1 className="title">
          HEY<br/>YOU !
        </h1>

        <div className="vinyl-wrapper">
          <div className={`vinyl ${isPlaying ? '' : 'paused'}`}>
            <div className="groove"></div>
            <div className="groove"></div>
            <div className="groove"></div>
            <div className="groove"></div>
            <div className="groove"></div>
            <div className="groove"></div>
            <div className="groove"></div>
            <div className="groove"></div>
            <div className="groove"></div>
            <div className="groove"></div>
            
            <div className="center-label">
              <button 
                onClick={togglePlay} 
                className="play-button-center"
              >
                ❤︎
              </button>
            </div>
          </div>
          
          
        </div>

        <div className="event-info">
          <p>
            I might not be the right one<br/>
            It might not be the right time<br/>
            But there's something about us I've got to do<br/>
            Some kind of secret I will share with you<br/>
            I need you more than anything in my life<br/>
            I want you more than anything in my life<br/>
            I'll miss you more than anyone in my life
          </p>
        </div>

        <div className="footer">
          <p>Happy Valentine's Day</p>
          <p className="website">To Nabhat K.</p>
        </div>
      </div>
    </div>
  );
}