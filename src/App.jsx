import { useState } from 'react';
import './App.css';
import Search from './components/Search';
import Line from './components/Line';
import emojiList from './assets/emojiList.json';

function App() {
    const [searchResults, setSearchResults] = useState([]);
    const [copiedEmoji, setCopiedEmoji] = useState('');

    return (
        <>
            <Search emojiList={emojiList} setSearchResults={setSearchResults} />
            {searchResults.map((result, index) => {
                return (
                    <Line
                        key={index}
                        icon={result.symbol}
                        text={result.title}
                        setCopiedEmoji={setCopiedEmoji}
                    />
                );
            })}
        </>
    );
}

export default App;
