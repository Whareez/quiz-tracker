import { quizQuestions } from "./questions.js";

// console.log(quizQuestions)

const questionContainer = document.getElementById("questions");

quizQuestions.forEach((question, idx) => {
    let questionDiv = document.createElement("div");

    let questionText = document.createElement("h3");
    questionText.textContent = `Q${idx + 1}: ${question.question}`;
    questionDiv.appendChild(questionText);

    question.options.forEach((option) => {
        let optionLabel = document.createElement("label");
        let optionInput = document.createElement("input");
        optionInput.type = "radio";
        optionInput.name = `question${idx}`;
        optionInput.value = option.text;


        optionInput.addEventListener("change", () => {
            if (option.correct) {
                alert("Correct!");
            } else {
                alert("Wrong answer. Try again!");
            }
        });


        optionLabel.appendChild(optionInput);
        optionLabel.appendChild(document.createTextNode(option.text));
        questionDiv.appendChild(optionLabel);
    });

    questionContainer.appendChild(questionDiv);
});