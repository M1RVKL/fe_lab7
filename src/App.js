import React from 'react';
import Header from './components/Header';
import Content from './components/Contents';
import Image from './components/Image';
import './App.css';

function App() {
    return (
        <div className="App">
            <h1>Завдання 1</h1>
            <Header />
            <Content />
            <Image />
        </div>
    );
}

export default App;