import { useState, useEffect } from "react";

function TakeQuiz() {
    const [quizQuestions, setQuizQuestions] = useState([]);

    useEffect(() => {
        const data = localStorage.getItem('quizData');
        if (data) {
            const parsed = JSON.parse(data);
            setQuizQuestions(parsed);
        }
        console.log('Loaded Data : ', data);

    }, []);

    return (
        <div className="take-quiz">
            <h2>Take Quiz</h2>
            {quizQuestions.length > 0 && (
                <p> {quizQuestions[0].question}</p>
            )}
        </div>
    );
}

export default TakeQuiz;


