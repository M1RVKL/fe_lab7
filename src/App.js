import React from 'react';
import Header from './components/Header';
import Content from './components/Contents';
import Image from './components/Image';
import GoodsGallery from './components/GoodsGallery';
import './App.css';

function App() {
    return (
        <div className="App">
            <h1>Завдання 1</h1>
            <Header />
            <Content />
            <Image />
            
            <hr />
            
            <h1>Завдання 2</h1>
            <GoodsGallery />
        </div>
    );
}

export default App;