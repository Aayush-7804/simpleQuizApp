import { useEffect, useState } from "react";

export default function QuestionTimer({ timeout, onTimeout, mode }) {
  const [remainingTime, setRemainingTime] = useState(timeout);

  useEffect(() => {
    const timer = setTimeout(onTimeout, timeout);

    return () => {
      clearTimeout(timer);
    }
  }, [timeout, onTimeout]);

  useEffect(() => {
    const inter = setInterval(() => {
      setRemainingTime((preTime) => preTime - 100);
    }, 100);

    return () => {
      clearInterval(inter)
    }
  }, []);

  return <progress id="question-time" value={remainingTime} max={timeout} className={mode} />;
}
