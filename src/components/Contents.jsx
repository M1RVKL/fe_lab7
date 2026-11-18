import React, { Component } from 'react';

class Content extends Component {
    constructor(props) {
        super(props);
        this.state = {
            ninthActive: false,
            tenthActive: false
        };
    }

    toggleNinth = () => {
        this.setState(prevState => ({ ninthActive: !prevState.ninthActive }));
    }

    toggleTenth = () => {
        this.setState(prevState => ({ tenthActive: !prevState.tenthActive }));
    }

    render() {
        return (
            <div>
                <p>Хобі:</p>
                <ul>
                    <li>Карткові ігри (TCG)</li>
                    <li>Читання книг</li>
                    <li>Настільний теніс</li>
                </ul>
                <p>Улюблені книги або фільми:</p>
                <ol>
                    <li 
                        className={this.state.ninthActive ? 'highlight-1' : ''} 
                        onClick={this.toggleNinth}
                    >
                        "Мобі дік" 1851
                    </li>
                    <li 
                        className={this.state.tenthActive ? 'highlight-2' : ''} 
                        onClick={this.toggleTenth}
                    >
                        "О дивний новий світ" 1932
                    </li>
                    <li>"Бійня номер 5" 1969</li>
                </ol>
                <p>
                    <b>Хмельницький</b> (до 1954 року — Проскурів) — місто в Україні, адміністративний центр Хмельницької області та Хмельницького району. Розташоване на берегах річки Південний Буг, у мальовничому історичному регіоні Поділля.
                </p>
                <p>
                    Ключові дати з історії міста:
                    <br />у 1431 р. — перша письмова згадка про поселення (під назвою Плоскирів).
                    <br />у 1795 р. — місто отримує статус повітового центру та назву Проскурів.
                    <br />у 1937 р. — стає центром новоутвореної Кам'янець-Подільської області.
                    <br />у 1954 р. — місто перейменовано на Хмельницький на честь гетьмана Богдана Хмельницького.
                </p>
            </div>
        );
    }
}

export default Content;