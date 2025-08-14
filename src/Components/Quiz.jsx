import React, { useCallback, useState } from "react";
import QUESTIONS from "../questions.js";
import Question from "./Question.jsx";
import Summary from "./Summary.jsx";

export default function Quiz() {
  const [userAnswers, setUserAnswers] = useState([]);

  const activeQuestionIndex = userAnswers.length;

  const handleSelectAnswer = useCallback(function handleSelectAnswer(
    seletedAnswer
  ) {
    setUserAnswers((prevAnswer) => {
      return [...prevAnswer, seletedAnswer];
    });
  },
  []);

  const handleSkipAnswer = useCallback(
    () => handleSelectAnswer(null),
    [handleSelectAnswer]
  );

  const quizComplete = userAnswers.length === QUESTIONS.length;
  if (quizComplete) {
    return (
      <Summary userAnswers={userAnswers} />
    );
  }
  return (
    <div id="quiz">
      <Question
        key={activeQuestionIndex}
        index={activeQuestionIndex}
        onTimeout={handleSkipAnswer}
        onSelect={handleSelectAnswer}
      />
    </div>
  );
}
