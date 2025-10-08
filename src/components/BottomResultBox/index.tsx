import './index.scss'
type BottomResultBoxProps = {
  text: string;
};
function findLongestWord(text: string): string {
  const words = text
    .replace(/[.,!?]/g, "")
    .split(/\s+/)
    .filter(w => w.trim() !== "");
  let longest = "";
  for (const word of words) {
    if (word.length > longest.length) {
      longest = word;
    }
  }
  return longest;
}
function calculateReadingTime(text: string): string {
  if (!text || text.trim().length === 0) {
    return "-"; // 🔹 si le texte est vide, on ne retourne rien
  }
  const words = text.trim().split(/\s+/).filter(w => w.match(/[a-zA-ZÀ-ÿ']/));
  const wordsCount = words.length;

  const minutes = wordsCount / 225;
  if (minutes < 1 ) {
    return "Less than 1 minute";
  } else if (minutes < 2) {
    return "About 1 minute";
  } else {
    return `~${Math.round(minutes)} minutes`;
  }
}


const BottomResultBox: React.FC<BottomResultBoxProps> = ({ text }) => {

  const bottomResultBar = [
    {
      title: 'Average Reading Time:',
      value: calculateReadingTime(text),
    },
    {
      title: 'Longest word:',
      value: findLongestWord(text),
    },
  ]

  return (
    <div className="bottom-result-bar">
      {bottomResultBar.map(({ title, value }) => (
        <div className="result-box" key={title}>
          <span className="box-title">{title}</span>
          <span className="box-value">{value}</span>
        </div>
      ))}
    </div>
  )
}

export default BottomResultBox
