import React, { useState, useEffect } from 'react';

// A simple global state for lightbox to be called from anywhere
export const lightboxState = {
  open: null // function to open lightbox
};

function Lightbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [images, setImages] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    lightboxState.open = (imgs, index = 0) => {
      setImages(imgs);
      setCurrentIndex(index);
      setIsOpen(true);
    };
  }, []);

  if (!isOpen) return null;

  const handleClose = (e) => {
    if (e.target.id === 'lightbox' || e.target.classList.contains('lb-close')) {
      setIsOpen(false);
    }
  };

  const next = () => setCurrentIndex(c => (c + 1) % images.length);
  const prev = () => setCurrentIndex(c => (c - 1 + images.length) % images.length);

  return (
    <div id="lightbox" className={`lightbox ${isOpen ? '' : 'hidden'}`} onClick={handleClose}>
      <button className="lb-close" onClick={() => setIsOpen(false)}>✕</button>
      {images.length > 1 && <button className="lb-prev" onClick={prev}>‹</button>}
      {images.length > 1 && <button className="lb-next" onClick={next}>›</button>}
      
      <div className="lb-wrap">
        <img id="lbImg" src={images[currentIndex]} alt="" />
      </div>
      
      {images.length > 1 && (
        <div id="lbDots" className="lb-dots">
          {images.map((_, i) => (
            <span key={i} className={`lb-dot ${i === currentIndex ? 'active' : ''}`} onClick={() => setCurrentIndex(i)}></span>
          ))}
        </div>
      )}
      
      {images.length > 1 && (
        <div id="lbCount" className="lb-count">{currentIndex + 1} / {images.length}</div>
      )}
    </div>
  );
}

export default Lightbox;
