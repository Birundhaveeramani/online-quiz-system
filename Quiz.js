import React, { useEffect, useState } from 'react';
import axios from 'axios';

function Quiz() {

    const [questions, setQuestions] = useState([]);
    const [current, setCurrent] = useState(0);
    const [score, setScore] = useState(0);
    const [showScore, setShowScore] = useState(false);

    useEffect(() => {
        axios.get('http://localhost:5000/api/quiz')
        .then(res => setQuestions(res.data))
        .catch(err => console.log(err));
    }, []);

    const handleAnswer = (option) => {

        if(option === questions[current].answer){
            setScore(score + 1);
        }

        const nextQuestion = current + 1;

        if(nextQuestion < questions.length){
            setCurrent(nextQuestion);
        } else {
            setShowScore(true);
        }
    }

    if(questions.length === 0){
        return <h2>Loading...</h2>
    }

    return (
        <div style={{ width: '500px', margin: 'auto' }}>

            {
                showScore ? (
                    <h2>Your Score: {score}/{questions.length}</h2>
                ) : (
                    <div>

                        <h3>{questions[current].question}</h3>

                        {
                            questions[current].options.map((option, index) => (

                                <button
                                    key={index}
                                    onClick={() => handleAnswer(option)}
                                    style={{
                                        display: 'block',
                                        margin: '10px',
                                        padding: '10px',
                                        width: '100%'
                                    }}
                                >
                                    {option}
                                </button>

                            ))
                        }

                    </div>
                )
            }

        </div>
    );
}

export default Quiz;