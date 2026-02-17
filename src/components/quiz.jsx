import { useState } from "react";
import Results from "./result";

function Quiz(){
    const questionBank=[
        {
            question:"What is the capital of France? ",
            options:["Berlin","London","Paris","Rome"],
            answer:"Paris"
        },
        {
            question:"Which language is used for web apps? ",
            options:["Phython","JavaScript","Java","All"],
            answer:"All"
        },
        {
            question:"What does JSX stand for? ",
            options:["JavaScript XML","Java Syntax","Just a example","None of the above"],
            answer:"JavaScript XML"
        }
    ]


    // const[optionSelected, setOptionSelected]=useState("None");
    const initialAnsers=[null,null,null];
    const[currentQuestion, setCurrentQuestion]=useState(0);
    const[userAnswers, setUserAnswers]=useState(initialAnsers);
    const selectedAnswer=userAnswers[currentQuestion];
    const[isQuizFinished, setIsQuizFinished]=useState(false);

    function handleSelectOption(option){
        // setOptionSelected(option)
        const newUserAnswers=[...userAnswers];
        newUserAnswers[currentQuestion]=option;
        setUserAnswers(newUserAnswers);


    }

    function goToNext() {
        if(currentQuestion===questionBank.length-1){
            setIsQuizFinished(true);
        }else{
            setCurrentQuestion(currentQuestion+1);
        }
    }

    function goToPrev(){
        if(currentQuestion>0){
           setCurrentQuestion(currentQuestion-1);
        }
    }

     function restartQuiz() {
        setUserAnswers(initialAnsers);
        setCurrentQuestion(0);
        setIsQuizFinished(false);
        
    }

    if(isQuizFinished) {
        return (
            <Results 
            userAnswer={userAnswers} 
            questionBank={questionBank}
            restartQuiz={restartQuiz}
            />
        );
    }
        return (
            <div>
                <h2>Question {currentQuestion+1}</h2>
                <p className="question">{questionBank[currentQuestion].question}</p>
                {questionBank[currentQuestion].options.map((option)=>(
                    <button 
                    className={"option"+ (selectedAnswer === option ? " selected" : "" )} 
                    onClick={() => handleSelectOption(option)}
                    >
                        {option}
                    </button>
                ))}

                {/* <p>Option Selected: {optionSelected}</p> */}

                <div className="nav-buttons">
                    <button onClick={goToPrev} disabled={currentQuestion===0}>Previous</button>
                    <button onClick={goToNext} disabled={selectedAnswer===null}>
                        {currentQuestion === questionBank.length-1 ? "Finish Quiz" : "Next"}
                        
                    </button>
                </div>
            </div>
        );
    
}

export default Quiz;