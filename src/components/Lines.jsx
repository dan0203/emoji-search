import Line from './Line';

const Lines = ({ searchResults, setCopiedEmoji }) => {
    return (
        <div>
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
        </div>
    );
};

export default Lines;
