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
                <div>
                    <p><strong>{quizQuestions[0].question}</strong></p>

                    <ul>
                        {quizQuestions[0].options.map((opt, i) => (
                            <li key={i}>{opt}</li>
                        ))}
                    </ul>
                </div>
            )}
        </div>
    );

}

export default TakeQuiz;


