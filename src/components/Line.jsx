import copyToClipboard from '../utils/clipboard';

const Line = ({ icon, text, setCopiedEmoji }) => {
    return (
        <div
            className="line"
            onClick={event => {
                if (event.target.className === 'icon') {
                    // L'emoji est dans le innerText de cet élément du DOM
                    setCopiedEmoji(event.target.innerText);
                    copyToClipboard(event.target.innerText);
                } else if (event.target.className === 'text') {
                    // L'emoji est dans le innerText du frère de cet élément du DOM
                    setCopiedEmoji(
                        event.target.previousElementSibling.innerText,
                    );
                    copyToClipboard(
                        event.target.previousElementSibling.innerText,
                    );
                } else if (event.target.className === 'line') {
                    // L'emoji est dans le innerText du premier enfant de cet élément du DOM
                    setCopiedEmoji(event.target.firstChild.innerText);
                    copyToClipboard(event.target.firstChild.innerText);
                }
            }}
        >
            <div className="icon">{icon}</div>
            <div className="text">{text}</div>
        </div>
    );
};

export default Line;
