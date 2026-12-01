import React, { useState } from 'react';

function Image() {
    const [isVisible, setIsVisible] = useState(true);
    const [imgWidth, setImgWidth] = useState(600);

    return (
        <div>
            {isVisible && (
                <a href="https://khm.gov.ua/" target="_blank" rel="noreferrer">
                  <img 
                        src={process.env.PUBLIC_URL + '/Hmelnytsky.jpg'} 
                        alt="Хмельницький" 
                        width={imgWidth} 
                    />
                </a>
            )}
            <div className="controls">
                <button onClick={() => setIsVisible(true)}>Додати</button>
                <button onClick={() => setImgWidth(prev => prev + 50)}>Збільшити</button>
                <button onClick={() => setImgWidth(prev => (prev > 50 ? prev - 50 : prev))}>Зменшити</button>
                <button onClick={() => setIsVisible(false)}>Видалити</button>
            </div>
        </div>
    );
}

export default Image;