import { useState } from 'react'
import './index.scss'

type TextAreaProps = {
  onTextChange: (value: string) => void;
};


const TextArea: React.FC<TextAreaProps> = ({onTextChange}) => {
  const [text, setText] = useState<string>("");
  const handleChange = (event: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = event.target.value;
    setText(value);
    onTextChange(value);
  }

  return <textarea className="text-area" value={text} onChange={handleChange} placeholder="Paste your text here..." />
}

export default TextArea
