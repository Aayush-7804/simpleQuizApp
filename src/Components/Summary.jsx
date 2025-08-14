import quizCompleteImg from "../assets/quiz-complete.png";
import QUESTIONS from "../questions.js";

export default function Summary({ userAnswers }) {
    const totle = userAnswers.length;
    const skipped = userAnswers.filter(answer => answer === null).length;
    const correct = userAnswers.filter((answer,index)=> answer === QUESTIONS[index].answers[0]).length;

    const skippedAnswers = Math.round((skipped / totle) * 100);
    const correctAnswers = Math.round((correct / totle) * 100);
    const wrongAnswers = 100 - (correctAnswers + skippedAnswers);

  return (
    <div id="summary">
      <img src={quizCompleteImg} alt="QuizCompleted" />
      <h2>Quiz Completed !</h2>
      <div id="summary-stats">
        <p>
          <span className="number">{skippedAnswers}%</span>
          <span className="text">Skipped Answers</span>
        </p>
        <p>
          <span className="number">{correctAnswers}%</span>
          <span className="text">Answered Correctly</span>
        </p>
        <p>
          <span className="number">{wrongAnswers}%</span>
          <span className="text">Answered Incorrectly</span>
        </p>
      </div>
      <ol>
        {userAnswers.map((answer, index) => {
            let css = "user-answer";

            if(answer === null){
                css += " skipped";
            }else if(answer === QUESTIONS[index].answers[0]){
                css += " correct";
            }else{
                css += " wrong";
            }
          return (
            <li key={index}>
              <h3>{index + 1}</h3>
              <p className="question">{QUESTIONS[index].text}</p>
              <p className={css}>{answer ?? "Skipped"}</p>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
