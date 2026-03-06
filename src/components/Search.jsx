import { useState } from 'react';

const Search = ({ emojiList, setSearchResults }) => {
    const [search, setSearch] = useState('');

    return (
        <div>
            <h1>Emoji Search</h1>
            <input
                type="text"
                name="search"
                id="search"
                placeholder="What emoji are you looking for ?"
                value={search}
                onChange={event => {
                    setSearch(event.target.value);
                    event.target.value !== ''
                        ? setSearchResults(
                              emojiList.filter(emoji =>
                                  emoji.keywords.includes(event.target.value),
                              ),
                          )
                        : setSearchResults(emojiList.slice(0, 20));
                }}
            />
        </div>
    );
};

export default Search;
