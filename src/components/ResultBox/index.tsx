import './index.scss'
import { pronouns } from '../../data/pronouns';

type ResultBoxProps = {
  text: string;
};

function cleanText(text: string): string {
  return text.replace(/\r/g, " ").replace(/\n/g, " ").trim();
}
function countCharacters(text: string): number {
  return text.length;
}
function countWords(text: string): number {
  const cleanedText = cleanText(text);
  const words = cleanedText.trim().split(/\s+/).filter(w => w.match(/[a-zA-ZÀ-ÿ']/));
  return words.length;
}
function countSentences(text: string): number {
  return text.split(/[.!?]+/).filter(s => s.trim() !== "").length;
}
function countParagraphs(text: string): number {
  return text.split(/\n+/).filter(p => p.trim() !== "").length;
}

function countPronous(text: string): number {
  const wordsArray = text
    .toLowerCase()
    .replace(/[.,!?]/g, "")
    .split(/\s+/);

  let count = 0;
  const lowerPronouns = pronouns.map(p => p.toLowerCase());

  for (const word of wordsArray) {
    if (lowerPronouns.includes(word)) {
      count++;
    }
  }
  return count;

}




const ResultBox: React.FC<ResultBoxProps> = ({ text }) => {
  const resultBar = [
    {
      title: 'Words',
      value: countWords(text),
    },
    {
      title: 'Characters',
      value: countCharacters(text),
    },
    {
      title: 'Sentences',
      value: countSentences(text),
    },
    {
      title: 'Paragraphs ',
      value: countParagraphs(text),
    },
    {
      title: 'Pronouns',
      value: countPronous(text),
    },
  ]

  return (
    <div className="result-bar">
      {resultBar.map(({ title, value }) => (
        <div className="result-box" key={title}>
          <span className="box-title">{title}</span>
          <span className="box-value">{value}</span>
        </div>
      ))}
    </div>
  )
}

export default ResultBox
