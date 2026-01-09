/**
 * ============================================
 * QUESTION CLASS
 * ============================================
 * 
 * This class handles displaying and interacting with a single question.
 * 
 * PROPERTIES TO CREATE:
 * - quiz (Quiz) - Reference to the Quiz instance
 * - container (HTMLElement) - DOM element to render into
 * - onQuizEnd (Function) - Callback when quiz ends
 * - questionData (object) - Current question from quiz.getCurrentQuestion()
 * - index (number) - Current question index
 * - question (string) - The decoded question text
 * - correctAnswer (string) - The decoded correct answer
 * - category (string) - The decoded category name
 * - wrongAnswers (array) - Decoded incorrect answers
 * - allAnswers (array) - Shuffled array of all answers
 * - answered (boolean) - Has user answered? Starts false
 * - timerInterval (number) - The setInterval ID
 * - timeRemaining (number) - Seconds left, starts at 30 seconds
 * 
 * METHODS TO IMPLEMENT:
 * - constructor(quiz, container, onQuizEnd)
 * - decodeHtml(html) - Decode HTML entities like &amp;
 * - shuffleAnswers() - Shuffle answers randomly
 * - getProgress() - Calculate progress percentage
 * - displayQuestion() - Render the question HTML
 * - addEventListeners() - Add click handlers to answers
 * - removeEventListeners() - Cleanup handlers
 * - startTimer() - Start countdown
 * - stopTimer() - Stop countdown
 * - handleTimeUp() - When timer reaches 0
 * - checkAnswer(choiceElement) - Check if answer is correct
 * - highlightCorrectAnswer() - Show correct answer
 * - getNextQuestion() - Load next or show results
 * - animateQuestion(duration) - Transition to next
 * 
 * HTML ENTITIES:
 * The API returns text with HTML entities like:
 * - &amp; should become &
 * - &quot; should become "
 * - &#039; should become '
 * 
 * Use this trick to decode:
 * const doc = new DOMParser().parseFromString(html, 'text/html');
 * return doc.documentElement.textContent;
 * 
 * SHUFFLE ALGORITHM (Fisher-Yates):
 * for (let i = array.length - 1; i > 0; i--) {
 *   const j = Math.floor(Math.random() * (i + 1));
 *   [array[i], array[j]] = [array[j], array[i]];
 * }
 */



// export default class Question {
  
//   // TODO: Create constructor(quiz, container, onQuizEnd)
//   // 1. Store the three parameters
//   // 2. Get question data: this.questionData = quiz.getCurrentQuestion()
//   // 3. Store index: this.index = quiz.currentQuestionIndex
//   // 4. Decode and store: question, correctAnswer, category
//   // 5. Decode wrong answers (use .map())
//   // 6. Shuffle all answers
//   // 7. Initialize: answered = false, timerInterval = null, timeRemaining
  
  
//   // TODO: Create decodeHtml(html) method
//   // Use DOMParser to decode HTML entities
  
  
//   // TODO: Create shuffleAnswers() method
//   // 1. Combine wrongAnswers and correctAnswer into one array
//   // 2. Shuffle using Fisher-Yates algorithm
//   // 3. Return shuffled array
  
  
//   // TODO: Create getProgress() method
//   // Calculate: ((index + 1) / quiz.numberOfQuestions) * 100
//   // Round to whole number
  
  
//   // TODO: Create displayQuestion() method
//   // 1. Create HTML string for the question card
//   //    (See index.html for the structure to use)
//   // 2. Use template literals with ${} for dynamic data
//   // 3. Set this.container.innerHTML = yourHTML
//   // 4. Call this.addEventListeners()
//   // 5. Call this.startTimer()
  
  
//   // TODO: Create addEventListeners() method
//   // 1. Get all answer buttons: document.querySelectorAll('.answer-btn')
//   // 2. Add click event to each: call this.checkAnswer(button)
//   // 3. Add keyboard support: listen for keys 1-4
//   //    Valid keys are: ['1', '2', '3', '4']
  
  
//   // TODO: Create removeEventListeners() method
//   // Remove any keyboard listeners you added
  
  
//   // TODO: Create startTimer() method
//   // 1. Get timer display element
//   // 2. Use setInterval to run every 1000ms (1 second)
//   // 3. Decrement timeRemaining
//   // 4. Update the display
//   // 5. If timeRemaining <= 10 seconds, add 'warning' class
//   // 6. If timeRemaining <= 0, call stopTimer() and handleTimeUp()
  
  
//   // TODO: Create stopTimer() method
//   // Use clearInterval(this.timerInterval)
  
  
//   // TODO: Create handleTimeUp() method
//   // 1. Set answered = true
//   // 2. Call removeEventListeners()
//   // 3. Show correct answer (add 'correct' class)
//   // 4. Show "TIME'S UP!" message
//   // 5. Call animateQuestion() after a delay
  
  
//   // TODO: Create checkAnswer(choiceElement) method
//   // 1. If already answered, return early
//   // 2. Set answered = true
//   // 3. Stop the timer
//   // 4. Get selected answer from data-answer attribute
//   // 5. Compare with correctAnswer (case insensitive)
//   // 6. If correct: add 'correct' class, call quiz.incrementScore()
//   // 7. If wrong: add 'wrong' class, call highlightCorrectAnswer()
//   // 8. Disable other buttons (add 'disabled' class)
//   // 9. Call animateQuestion()
  
  
//   // TODO: Create highlightCorrectAnswer() method
//   // Find the button with correct answer and add 'correct-reveal' class
  
  
//   // TODO: Create getNextQuestion() method
//   // 1. Call quiz.nextQuestion()
//   // 2. If returns true: create new Question and display it
//   // 3. If returns false: show results using quiz.endQuiz()
//   //    Also add click listener to Play Again button
  
  
//   // TODO: Create animateQuestion(duration) method
//   // 1. Wait for 1500ms (transition delay)
//   // 2. Add 'exit' class to question card
//   // 3. Wait for duration
//   // 4. Call getNextQuestion()
  
// }

import { allQuestions } from "./index.js"
import{ quizs}from"./index.js"
  export class Qiestion{
  constructor(index){
    this.index=index
    this.category=allQuestions[index].category;
    this.difficult=allQuestions[index].difficulty;
    this.correctAnswer=allQuestions[index].correct_answer;
    this.incorrectAnswer=allQuestions[index].incorrect_answers;
    this.limit=allQuestions.length
    this.quetion=allQuestions[index].question;
    this.allAnswers=[this.correctAnswer,...this.incorrectAnswer].sort()
     this.selected=false
     this.timer
     this.progress=10
   }
   display(){
     
    document.querySelector(".question-card").classList.remove("hidden")
    document.querySelector(".app-container").style.minHeight="0vh"
    document.querySelector(".question-card").innerHTML=`
    
   
  <div class="xp-bar-container">
    <div class="xp-bar-header">
      <span class="xp-label">
        <i class="fa-solid fa-bolt"></i> Progress
      </span>
      <span class="xp-value">Question ${this.index}/${allQuestions.length}</span>
    </div>
    <div class="xp-bar">
      <div class="xp-bar-fill" style="width: ${this.progress}%"></div>
    </div>
  </div>

  <div class="stats-row">
    <div class="stat-badge category">
      <i class="fa-solid fa-bookmark"></i>
      <span>${this.category}</span>
    </div>

    <div class="stat-badge difficulty easy">
      <i class="fa-solid fa-face-smile"></i>
      <span>${this.difficult}</span>
    </div>

    <div class="stat-badge timer">
      <i class="fa-solid fa-stopwatch"></i>
      <span class="timer-value"></span>s
                  <audio id="timerSound" src="mixkit-casino-win-alarm-and-coins-1990.wav"></audio>

 

    </div>

    <div class="stat-badge counter">
      <i class="fa-solid fa-gamepad"></i>
      <span>${this.index+1}/${allQuestions.length}</span>
    </div>
  </div>

  <h2 class="question-text">${this.quetion}</h2>

  <ul class="answers-grid">
  ${this.allAnswers?this.allAnswers.map(function(answer){return ` <li class="answer-btn" data-answer="London">
      ${answer}
    </li>
`}).join(" "):""} 
  </ul>

  <p class="keyboard-hint">
    <i class="fa-regular fa-keyboard"></i>
    Press 1-4 to select
  </p>

  <div class="score-panel">
    <div class="score-item">
      <div class="score-item-label">Score</div>
      <div class="score-item-value">0</div>
    </div>
  </div>

 
  
    `
  
     let time=10;
      this.timer=setInterval(()=>{time--
         
      if(time==0){
             let soundEffects=document.querySelector("#timerSound").src="sound/mixkit-security-facility-breach-alarm-994.wav"
            let sounds=document.querySelector("#timerSound")
            sounds.play()
        clearInterval(this.timer)
         
                 document.querySelectorAll(".answer-btn").forEach((ele)=>{
                  
                  if( ele.innerHTML.includes(this.correctAnswer)){
                    this.index++
                    ele.classList.add("correct")
                           setTimeout(()=>{this.newquestioN()},1000)

                  }
                })
       }
        if(time<=5){
          let soundEffects=document.querySelector("#timerSound") 
        soundEffects.play()
          document.documentElement.style.setProperty("--neon-cyan", "red");


       }else{
                  document.documentElement.style.setProperty("--neon-cyan", "cyan");

       }
        
       
     document.querySelector(".timer-value").innerHTML=time
        document.querySelector(".timer").classList.remove("animate__wobble");

    setTimeout(function(){

       document.querySelector(".timer").classList.add("animate__animated","animate__wobble")

    },1)
    
       },1000)
   
  let allbchoice=document.querySelectorAll(".answer-btn")
  this.checkAnswer(allbchoice)
  }
 
 checkAnswer(arr) {
      
  arr.forEach((ele)=> {
    ele.addEventListener("click", (e)=> {

        if (this.selected) return;
      this.selected = true
            clearInterval(this.timer)
  
       let targetElement=e.target.innerHTML.trim()
      
         
      if(targetElement==this.correctAnswer){
       
        console.log("yes")
        e.target.classList.add("correct")
        quizs.score++
        console.log(quizs.score)
    let soundEffects=document.querySelector("#timerSound").src="mixkit-quick-win-video-game-notification-269.wav"
            let sounds=document.querySelector("#timerSound")
            sounds.play()

      }else{
         let soundEffects=document.querySelector("#timerSound").src="mixkit-wrong-answer-bass-buzzer-948.wav"
            let sounds=document.querySelector("#timerSound")
            sounds.play()
         e.target.classList.add("wrong")
  
      }
      
   
              this.index++
              
       this.animated(e.target)
       setTimeout(()=>{this.newquestioN()   


        },1000)
     });
  });
}
 
 animated(element){
 
 element.closest(".question-card").classList.remove("card")
  element.closest(".question-card").classList.add("card-animation")


 
  }
newquestioN(){
  let rank=0
  console.log("hi")
  if(this.index<allQuestions.length){
     let newquestion=new Qiestion (this.index)
     
      newquestion.display()
         
   }else{
    document.querySelector("#timerSound").src=""
     document.querySelector(".question-card").classList.add("hidden")
    document.querySelector(".results-card").classList.remove("hidden")
    document.querySelector(".results-score-display").innerHTML=`${quizs.score}/${allQuestions.length}`
    document.querySelector(".leaderboard-name").innerHTML=`${quizs.playName}`
    document.querySelector(".leaderboard-rank").innerHTML=`#${rank+=1}`
          document.documentElement.style.setProperty("--neon-cyan", "cyan");

    this.checkrange()
    this.reset()
  }
 
}
checkrange(){
  let range=Math.floor((quizs.score/allQuestions.length)*100)+"% Accuracy"
  document.querySelector(".results-percentage").innerHTML=`${range}`
} 

   
 reset(){
  document.querySelector(".btn-restart").addEventListener("click",function(){
setTimeout(function(){
   document.querySelector(".quiz-setup").classList.remove("hidden")
   document.querySelector(".results-card").classList.add("hidden")
          document.documentElement.style.setProperty("--neon-cyan", "cyan");



},1000)

  })
 
 }
   }