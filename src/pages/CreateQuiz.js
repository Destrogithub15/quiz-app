import { useState } from "react";


function CreateQuiz() {
    const [question, setQuestion] = useState('');
    const [option1, setOption1] = useState('');
    const [option2, setOption2] = useState('');
    const [option3, setOption3] = useState('');
    const [option4, setOption4] = useState('');
    const [correctAnswer, setCorrectAnswer] = useState(0);
    const [allQuestions, setAllQuestions] = useState([]);


    const handleSaveQuestion = () => {
        const questionData = {
            question,
            options: [option1, option2, option3, option4],
            correctAnswerIndex: correctAnswer,
        };

        const newAllQuestions = [...allQuestions, questionData];
        setAllQuestions(newAllQuestions);

        // Save to localStorage
        localStorage.setItem('quizData', JSON.stringify(newAllQuestions));

        setQuestion('');
        setOption1('');
        setOption2('');
        setOption3('');
        setOption4('');
        setCorrectAnswer(0);



        console.log('Saved Questions : ', questionData)
    }


    return (
        <div className="create-quiz" >
            <h2>Create Quiz Page</h2>
            <p>Total Questions Saved: {allQuestions.length}</p>

            <input type="text" placeholder="type your question" value={question} onChange={(e) => setQuestion(e.target.value)} />
            <br />
            <br />
            <input type="text" placeholder="Option 1" value={option1} onChange={(e) => setOption1(e.target.value)} />
            <input type="radio" name="correct" checked={correctAnswer === 0} onChange={() => setCorrectAnswer(0)} /> Correct

            <br />
            <br />
            <input type="text" placeholder="Option 2" value={option2} onChange={(e) => setOption2(e.target.value)} />
            <input type="radio" name="correct" checked={correctAnswer === 1} onChange={() => setCorrectAnswer(1)} /> Correct

            <br />
            <br />

            <input type="text" placeholder="Option 3" value={option3} onChange={(e) => setOption3(e.target.value)} />
            <input type="radio" name="correct" checked={correctAnswer === 2} onChange={() => setCorrectAnswer(2)} /> Correct

            <br />
            <br />
            <input type="text" placeholder="Option 4" value={option4} onChange={(e) => setOption4(e.target.value)} />
            <input type="radio" name="correct" checked={correctAnswer === 3} onChange={() => setCorrectAnswer(3)} />Correct

            <button onClick={handleSaveQuestion}>Save Question</button>
            <br /><br />
            <h3>Saved Questions:</h3>
            <ol>
                {allQuestions.map((q, index) => (
                    <li key={index}>
                        <strong>{q.question}</strong>
                        <ul>
                            {q.options.map((opt, i) => (
                                <li key={i}>
                                    {opt} {q.correctAnswerIndex === i && '✅'}
                                </li>
                            ))}
                        </ul>
                    </li>
                ))}
            </ol>



        </div >

    )
}


export default CreateQuiz;