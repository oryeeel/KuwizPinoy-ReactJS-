import React, { useState } from "react";
import "./Quiz.css";
import HistoryImage from '../images/history.jpg';
import CultureImage from '../images/culture.jpg';
import LanguageImage from '../images/language.jpg';
import TraditionsImage from '../images/tradition.jpg';
import GeographyImage from '../images/geography.jpg';
import HeroesImage from '../images/heroes.jpg';


const quizData = {
  History: [
    {
      question: "Who is known as the Father of the Philippine Revolution?",
      options: [
        "Andrés Bonifacio",
        "José Rizal",
        "Emilio Aguinaldo",
        "Apolinario Mabini",
      ],
      answer: "Andrés Bonifacio",
    },
    {
      question: "When did the Philippines gain independence from Spain?",
      options: ["1946", "1898",  "1935", "1965"],
      answer: "1898",
    },
    {
      question: "Who was the first President of the Philippines?",
      options: [
        "Manuel Quezon",
        "Jose Rizal",
        "Emilio Aguinaldo",
        "Ferdinand Marcos",
      ],
      answer: "Emilio Aguinaldo",
    },
    {
      question: "What year was the Philippine Constitution ratified?",
      options: ["1946", "1935", "1973", "1987"],
      answer: "1987",
    },
    {
      question:
        "Where did the Filipino people declare their independence from Spain?",
      options: ["Kawit", "Cavite", "Manila", "Luzon"],
      answer: "Kawit",
    },
    {
      question:
        "What was the name of the Philippine revolutionary government during the revolution?",
      options: [
        "Katipunan",
        "First Philippine Republic",
        "Malolos Republic",
        "Commonwealth",
      ],
      answer: "First Philippine Republic",
    },
    {
      question: "Who was the Philippine national hero executed in 1896?",
      options: [
        "Andrés Bonifacio",
        "Emilio Jacinto",
        "José Rizal",
        "Antonio Luna",
      ],
      answer: "José Rizal",
    },
    {
      question:
        "What is the name of the Philippine flag’s three stars represent?",
      options: [
        "Three Presidents",
        "Cavite, Manila, Palawan",
        "North, South, East",
        "Luzon, Visayas, Mindanao",
      ],
      answer: "Luzon, Visayas, Mindanao",
    },
    {
      question: "What event started the Philippine-American War?",
      options: [
        "Battle of Manila Bay",
        "Balangiga Massacre",
        "Philippine Declaration of Independence",
        "Battle of Tirad Pass",
      ],
      answer: "Battle of Manila Bay",
    },
    {
      question: "Who is known as the 'Brains of the Revolution'?",
      options: [
        "Emilio Aguinaldo",
        "Apolinario Mabini",
        "José Rizal",
        "Andrés Bonifacio",
      ],
      answer: "Apolinario Mabini",
    },
  ],

  Culture: [
    {
      question: "What is the traditional Filipino dance with bamboo poles?",
      options: ["Tinikling", "Singkil", "Itik-Itik", "Pandanggo sa Ilaw"],
      answer: "Tinikling",
    },
    {
      question:
        "Which festival is celebrated in the Philippines with colorful masks and costumes?",
      options: ["Sinulog", "Ati-Atihan", "Pahiyas", "Dinagyang"],
      answer: "Ati-Atihan",
    },
    {
      question: "What is the Filipino Christmas lantern called?",
      options: ["Bayanihan", "Balangay", "Parol", "Salakot"],
      answer: "Parol",
    },
    {
      question:
        "Which traditional Filipino martial art involves stick fighting?",
      options: ["Arnis", "Kali", "Eskrima", "All of the above"],
      answer: "All of the above",
    },
    {
      question: "What is a 'Bayanihan' in Filipino culture?",
      options: [
        "Community spirit",
        "A traditional dance",
        "A Filipino dish",
        "A festival",
      ],
      answer: "Community spirit",
    },
    {
      question: "Which Filipino dish is made of marinated raw fish?",
      options: ["Adobo", "Kinilaw", "Sinigang", "Lechon"],
      answer: "Kinilaw",
    },
    {
      question:
        "What is the name of the Filipino boat traditionally used in fishing and transportation?",
      options: ["Balangay", "Vinta", "Bangka", "Paraw"],
      answer: "Bangka",
    },
    {
      question: "Which musical instrument is native to the Philippines?",
      options: ["Didgeridoo", "Koto", "Sitar", "Kulintang"],
      answer: "Kulintang",
    },
    {
      question: "What is the traditional Filipino hat called?",
      options: ["Salakot", "Sombrero", "Kepi", "Tengkolok"],
      answer: "Salakot",
    },
    {
      question: "What is the Filipino word for hospitality?",
      options: [
        "Malasakit",
        "Pakikipagkapwa",
        "Pagkain",
        "Pagiging mabuting tao",
      ],
      answer: "Pakikipagkapwa",
    },
  ],

  Language: [
    {
      question: "What is the Filipino word for 'thank you'?",
      options: ["Salamat", "Kamusta", "Mabuhay", "Maganda"],
      answer: "Salamat",
    },
    {
      question: "What is the Filipino word for 'beautiful'?",
      options: ["Mahal", "Maganda", "Mabuti", "Malakas"],
      answer: "Maganda",
    },
    {
      question: "What does 'Mabuhay' mean?",
      options: ["Welcome", "Goodbye", "Long live", "Cheers"],
      answer: "Long live",
    },
    {
      question: "Which of these is a Philippine national language?",
      options: ["Tagalog", "Cebuano", "Ilocano", "All of the above"],
      answer: "All of the above",
    },
    {
      question: "Which language is spoken primarily in the Visayas region?",
      options: ["Cebuano", "Tagalog", "Ilocano", "Kapampangan"],
      answer: "Cebuano",
    },
    {
      question: "Which script was used in ancient Filipino writing?",
      options: ["Latin", "Baybayin", "Arabic", "Cyrillic"],
      answer: "Baybayin",
    },
    {
      question: "What is the Filipino word for 'love'?",
      options: ["Ganda", "Tiwala", "Pag-ibig", "Bayan"],
      answer: "Pag-ibig",
    },
    {
      question: "Which phrase means 'Good morning' in Filipino?",
      options: ["Kamusta", "Salamat", "Paalam", "Magandang umaga"],
      answer: "Magandang umaga",
    },
    {
      question: "What does 'Kapamilya' mean?",
      options: ["Family member", "Friend", "Neighbor", "Stranger"],
      answer: "Family member",
    },
    {
      question: "What is the term for Filipino slang or colloquial language?",
      options: ["Bisaya", "Taglish", "Hokkien", "Chavacano"],
      answer: "Taglish",
    },
  ],
  Filipino_Traditions: [
    {
      question: "What is the Filipino tradition of 'Pamamanhikan'?",
      options: [
        "Asking for marriage blessing",
        "Wedding ceremony",
        "Family reunion",
        "Harvest festival",
      ],
      answer: "Asking for marriage blessing",
    },
    {
      question: "What is 'Bayanihan' known for?",
      options: [
        "Religious festival",
        "Community cooperation",
        "Filipino dish",
        "Dance form",
      ],
      answer: "Community cooperation",
    },
    {
      question: "What is the traditional Filipino practice of 'Mano'?",
      options: [
        "Handwashing ritual",
        "Gift-giving",
        "Gesture of respect to elders",
        "Dance move",
      ],
      answer: "Gesture of respect to elders",
    },
    {
      question: "What is the Filipino Christmas season called?",
      options: ["Semana Santa", "Ati-Atihan", "Flores de Mayo", "Pasko"],
      answer: "Pasko",
    },
    {
      question: "Which month is the 'Flores de Mayo' festival celebrated?",
      options: ["May", "December", "January", "March"],
      answer: "May",
    },
    {
      question: "What is the term for traditional Filipino tattooing?",
      options: ["Tatak", "Batok", "Sulat", "Pintura"],
      answer: "Batok",
    },
    {
      question: "What is 'Harana'?",
      options: [
        "Fishing technique",
        "Festival dance",
        "Traditional Filipino serenade",
        "Cooking style",
      ],
      answer: "Traditional Filipino serenade",
    },
    {
      question: "What is 'Simbang Gabi'?",
      options: [
        "A cooking method",
        "Traditional dance",
        "Harvest festival",
        "Pre-dawn mass before Christmas",
      ],
      answer: "Pre-dawn mass before Christmas",
    },
    {
      question: "What does 'Pamahiin' refer to in Filipino culture?",
      options: [
        "Superstitions",
        "Celebrations",
        "Food offerings",
        "Storytelling",
      ],
      answer: "Superstitions",
    },
    {
      question: "What is the significance of the 'Parol' during Christmas?",
      options: [
        "Traditional food",
        "Symbolizes hope and light",
        "Dance prop",
        "Musical instrument",
      ],
      answer: "Symbolizes hope and light",
    },
  ],

  Filipino_Geography: [
    {
      question: "Which island is the largest in the Philippines?",
      options: ["Luzon", "Palawan", "Mindoro", "Mindanao"],
      answer: "Luzon",
    },
    {
      question: "What is the highest mountain in the Philippines?",
      options: ["Mount Pulag", "Mount Apo", "Mount Banahaw", "Mount Mayon"],
      answer: "Mount Apo",
    },
    {
      question: "Which body of water lies to the west of the Philippines?",
      options: ["Philippine Sea", "Celebes Sea", "South China Sea", "Sulu Sea"],
      answer: "South China Sea",
    },
    {
      question: "What is the capital city of the Philippines?",
      options: ["Cebu City", "Davao City", "Quezon City", "Manila"],
      answer: "Manila",
    },
    {
      question:
        "Which province is known as the 'Sugar Bowl of the Philippines'?",
      options: ["Negros Occidental", "Cebu", "Batangas", "Pampanga"],
      answer: "Negros Occidental",
    },
    {
      question: "Which Philippine island is famous for its Underground River?",
      options: ["Mindoro", "Palawan", "Leyte", "Bohol"],
      answer: "Palawan",
    },
    {
      question: "Which city is known as the 'City of Pines'?",
      options: ["Tagaytay", "Davao", "Baguio", "Iloilo"],
      answer: "Baguio",
    },
    {
      question: "What is the name of the famous volcano located in Albay?",
      options: ["Taal Volcano", "Pinatubo", "Bulusan", "Mayon Volcano"],
      answer: "Mayon Volcano",
    },
    {
      question:
        "Which island group is located in the southernmost part of the Philippines?",
      options: ["Mindanao", "Visayas", "Luzon", "Palawan"],
      answer: "Mindanao",
    },
    {
      question: "Which river is the longest in the Philippines?",
      options: [
        "Pasig River",
        "Cagayan River",
        "Agusan River",
        "Mindanao River",
      ],
      answer: "Cagayan River",
    },
  ],

  Filipino_Heroes: [
    {
      question:
        "Who is the Philippine national hero known as the 'Great Malayan'?",
      options: [
        "José Rizal",
        "Andrés Bonifacio",
        "Emilio Aguinaldo",
        "Apolinario Mabini",
      ],
      answer: "José Rizal",
    },
    {
      question: "Who founded the Katipunan?",
      options: [
        "Emilio Aguinaldo",
        "Andrés Bonifacio",
        "José Rizal",
        "Marcelo H. del Pilar",
      ],
      answer: "Andrés Bonifacio",
    },
    {
      question: "Who is the 'Brains of the Philippine Revolution'?",
      options: [
        "José Rizal",
        "Emilio Aguinaldo",
        "Apolinario Mabini",
        "Antonio Luna",
      ],
      answer: "Apolinario Mabini",
    },
    {
      question:
        "Which hero was known as the 'King of the Philippine Literature'?",
      options: [
        "Nick Joaquin",
        "Carlos P. Romulo",
        "Lope K. Santos",
        "José Rizal",
      ],
      answer: "José Rizal",
    },
    {
      question: "Who was the first President of the Philippines?",
      options: [
        "Emilio Aguinaldo",
        "Manuel Quezon",
        "José Rizal",
        "Sergio Osmeña",
      ],
      answer: "Emilio Aguinaldo",
    },
    {
      question: "Who wrote the Philippine national anthem?",
      options: [
        "José Rizal",
        "Julian Felipe",
        "Andrés Bonifacio",
        "Marcelo H. del Pilar",
      ],
      answer: "Julian Felipe",
    },
    {
      question:
        "Who was the youngest Filipino martyr executed during the revolution?",
      options: [
        "José Rizal",
        "Andrés Bonifacio",
        "Gregorio del Pilar",
        "Emilio Jacinto",
      ],
      answer: "Gregorio del Pilar",
    },
    {
      question: "Who was the first Filipino woman doctor?",
      options: [
        "Maria Paz Mendoza-Guazon",
        "Hilaria de Aguinaldo",
        "Julieta Goco",
        "Fe del Mundo",
      ],
      answer: "Fe del Mundo",
    },
    {
      question:
        "Who is the Filipino hero known for his fiery speeches during the revolution?",
      options: [
        "Andrés Bonifacio",
        "José Rizal",
        "Emilio Aguinaldo",
        "Apolinario Mabini",
      ],
      answer: "Andrés Bonifacio",
    },
    {
      question: "Who was the Filipino hero nicknamed 'Lapu-Lapu'?",
      options: [
        "A poet",
        "A Datu and warrior who defeated Magellan",
        "A revolutionary leader",
        "A scientist",
      ],
      answer: "A Datu and warrior who defeated Magellan",
    },
  ],
};

const categoryImages = {
  History: HistoryImage,
  Culture: CultureImage,
  Language: LanguageImage,
  Filipino_Traditions: TraditionsImage,
  Filipino_Geography: GeographyImage,
  Filipino_Heroes: HeroesImage
};

export default function QuizFeature() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [answersCorrect, setAnswersCorrect] = useState([]);

  const categories = Object.keys(quizData);



  
  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
    setAnswersCorrect([]);
  };

  const questions = selectedCategory ? quizData[selectedCategory] : [];

  const handleAnswer = (selected) => {
  const isCorrect = selected === questions[currentQuestion].answer;

  if (isCorrect) {
    setScore(score + 1);
  }

  setAnswersCorrect([...answersCorrect, isCorrect]);

  const next = currentQuestion + 1;
  if (next < questions.length) {
    setCurrentQuestion(next);
  } else {
    setShowResult(true);
  }
};

  if (!selectedCategory) {
    return (
      <div className="quiz-container">
        <h2 className="quiz-title">Pumili ng Kategorya (Choose a Category)</h2>
        
        <div className="category-grid">
          {categories.map((cat) => (
            <div 
              key={cat}
              className="category-card"
              onClick={() => handleCategorySelect(cat)}
            >
              <div className="category-image-container">
                <img 
                  src={categoryImages[cat]} 
                  alt={cat.replace(/_/g, " ")} 
                  className="category-image"
                />
              </div>
              <div className="category-info">
                <h3 className="category-name">{cat.replace(/_/g, " ")}</h3>
                <p className="question-count">{quizData[cat].length} Questions</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  const progressPercentage = Math.round(
    (currentQuestion / questions.length) * 100
  );

  const retakeQuiz = () => {
  setCurrentQuestion(0);
  setScore(0);
  setShowResult(false);
  setAnswersCorrect([]);
};

  return (
    <div className="quiz-container">
      {!showResult ? (
        <div className="question-container">
          {/* Progress Bar */}
          <div className="progress-container">
            <div className="progress-bar" style={{ width: `${progressPercentage}%` }}></div>
          </div>
          <div className="progress-text">
            <span>Question {currentQuestion + 1} of {questions.length}</span>
            <span>{progressPercentage}%</span>
          </div>

          {/* Question */}
          <h2 className="question-text">{questions[currentQuestion].question}</h2>
          
          {/* Options */}
          <div className="options-container">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                className="option-button"
                onClick={() => handleAnswer(option)}
              >
                <span className="option-prefix">{String.fromCharCode(65 + index)}.</span>
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div className="results-container">
          <div className="results-icon">✓</div>
          <h2 className="results-title">Tapos na ang Quiz! (Quiz Completed!)</h2>
          <p className="results-score">
           Iyong Score: <span>{score}</span> / {questions.length}
           </p>

            <div className="results-detail">
              <h3>Result per Question:</h3>
              <div className="result-grid">
                <ul>
                  {answersCorrect.slice(0, 5).map((isCorrect, index) => (
                    <li key={index}>
                      Question {index + 1}: {isCorrect ? "✅" : "❌"}
                    </li>
                  ))}
                </ul>
                <ul>
                  {answersCorrect.slice(5).map((isCorrect, index) => (
                    <li key={index + 5}>
                      Question {index + 6}: {isCorrect ? "✅" : "❌"}
                    </li>
                  ))}
                </ul>
              </div>
            </div>


          <div className="button-group">
            <button
              className="restart-button"
              onClick={retakeQuiz}
            >
              Ulitin ang Pagsusulit (Retake Quiz)
            </button>

            <button
              className="restart-button"
              onClick={() => setSelectedCategory(null)}
            >
              Pumili ng Ibang Kategorya (Choose Another Category)
            </button>
          </div>

        </div>
      )}
    </div>
  );
}