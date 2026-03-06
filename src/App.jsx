import { useState } from 'react';
import emojiList from './assets/emojiList.json';
import './App.css';
import Search from './components/Search';
import Lines from './components/Lines';

function App() {
    const [searchResults, setSearchResults] = useState(emojiList.slice(0, 20));
    const [copiedEmoji, setCopiedEmoji] = useState('');

    return (
        <>
            <main>
                <Search
                    emojiList={emojiList}
                    setSearchResults={setSearchResults}
                />

                <Lines
                    searchResults={searchResults}
                    setCopiedEmoji={setCopiedEmoji}
                />
            </main>
        </>
    );
}

export default App;
