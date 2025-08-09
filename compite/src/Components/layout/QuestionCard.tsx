type QuestionProps = {
  question: string;
  options: string[];
  onSelect: (option: string) => void;
  selected?: string;
};

const QuestionCard: React.FC<QuestionProps> = ({ question, options, onSelect, selected }) => {
  return (
    <div className="bg-white shadow p-4 rounded mb-4">
      <p className="font-medium mb-2">{question}</p>
      {options.map((option, idx) => (
        <button
          key={idx}
          onClick={() => onSelect(option)}
          className={`block w-full text-left px-4 py-2 border rounded mb-2
            ${selected === option ? "bg-blue-100 border-blue-500" : "border-gray-300"}
          `}
        >
          {option}
        </button>
      ))}
    </div>
  );
};

export default QuestionCard
