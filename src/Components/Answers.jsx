import { useRef } from "react";

export default function Answers({
  answers,
  selectedAnswer,
  answerState,
  onSelect,
}) {
  const shuffledAnswers = useRef();

  if (!shuffledAnswers.current) {
    shuffledAnswers.current = [...answers];
    shuffledAnswers.current.sort(() => Math.random() - 0.5);
  }

  return (
    <ul id="answers">
      {shuffledAnswers.current.map((answer) => {
        let css = "";

        const isSlected = selectedAnswer === answer;
        if (answerState === "answered" && isSlected) {
          css = "selected";
        }
        if (
          (answerState === "correct" || answerState === "wrong") &&
          isSlected
        ) {
          css = answerState;
        }
        return (
          <li key={answer} className="answer">
            <button
              className={css}
              onClick={() => onSelect(answer)}
              disabled={answerState !== ""}
            >
              {answer}
            </button>
          </li>
        );
      })}
    </ul>
  );
}
