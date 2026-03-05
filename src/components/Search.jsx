const Search = ({ emojiList, setSearchResults }) => {
    return (
        <div>
            <h1>Emoji Search</h1>
            <input
                type="text"
                name="search"
                id="search"
                placeholder="What emoji are you looking for ?"
                onChange={event => {
                    setSearchResults(
                        emojiList.filter(emoji =>
                            emoji.keywords.includes(event.target.value),
                        ),
                    );
                }}
            />
        </div>
    );
};

export default Search;
