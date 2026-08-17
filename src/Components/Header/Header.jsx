import './header.css';
import { useState } from 'react';

const Header = () => {
    const [text, setText] = useState('');

    const clearText = () => {
        setText('');
    };

    return (
        <div className="header">
            <input
                autoFocus
                placeholder="Введите текст..."
                className="header-input"
                type="text"
                value={text}
                onChange={(e) => {
                    setText(e.target.value);
                }}
            />

            <button
                className="header-button"
                onClick={clearText}
            >
                Очистить
            </button>

            <div className="echo">
                <p>
                    Вы ввели: {text === '' ? 'пустую строку' : text}
                </p>

                <p>
                    Количество символов: {text.length}
                </p>
            </div>
        </div>
    );
};

export default Header;