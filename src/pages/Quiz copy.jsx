import React, { useState } from "react";
import "./Quiz.css";
const quizData = {
  History: [
    {
      question: "Who is known as the Father of the Philippine Revolution?",
      options: [
        "José Rizal",
        "Andrés Bonifacio",
        "Emilio Aguinaldo",
        "Apolinario Mabini",
      ],
      answer: "Andrés Bonifacio",
    },
    {
      question: "When did the Philippines gain independence from Spain?",
      options: ["1898", "1946", "1935", "1965"],
      answer: "1898",
    },
    {
      question: "Who was the first President of the Philippines?",
      options: [
        "Manuel Quezon",
        "Emilio Aguinaldo",
        "Jose Rizal",
        "Ferdinand Marcos",
      ],
      answer: "Emilio Aguinaldo",
    },
    {
      question: "What year was the Philippine Constitution ratified?",
      options: ["1987", "1935", "1973", "1946"],
      answer: "1987",
    },
    {
      question:
        "Where did the Filipino people declare their independence from Spain?",
      options: ["Manila", "Cavite", "Kawit", "Luzon"],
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
        "Luzon, Visayas, Mindanao",
        "Cavite, Manila, Palawan",
        "North, South, East",
        "Three Presidents",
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
      options: ["Ati-Atihan", "Sinulog", "Pahiyas", "Dinagyang"],
      answer: "Ati-Atihan",
    },
    {
      question: "What is the Filipino Christmas lantern called?",
      options: ["Parol", "Bayanihan", "Balangay", "Salakot"],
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
      options: ["Adobo", "Sinigang", "Kinilaw", "Lechon"],
      answer: "Kinilaw",
    },
    {
      question:
        "What is the name of the Filipino boat traditionally used in fishing and transportation?",
      options: ["Bangka", "Balangay", "Vinta", "Paraw"],
      answer: "Bangka",
    },
    {
      question: "Which musical instrument is native to the Philippines?",
      options: ["Kulintang", "Koto", "Sitar", "Didgeridoo"],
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
        "Pagkain",
        "Pakikipagkapwa",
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
      question: "Which of these is a Philippine national language?",
      options: ["Tagalog", "Cebuano", "Ilocano", "All of the above"],
      answer: "All of the above",
    },
    {
      question: "What does 'Mabuhay' mean?",
      options: ["Welcome", "Goodbye", "Cheers", "Long live"],
      answer: "Long live",
    },
    {
      question: "Which language is spoken primarily in the Visayas region?",
      options: ["Tagalog", "Cebuano", "Ilocano", "Kapampangan"],
      answer: "Cebuano",
    },
    {
      question: "What is the Filipino word for 'beautiful'?",
      options: ["Maganda", "Mahal", "Mabuti", "Malakas"],
      answer: "Maganda",
    },
    {
      question: "Which script was used in ancient Filipino writing?",
      options: ["Baybayin", "Latin", "Arabic", "Cyrillic"],
      answer: "Baybayin",
    },
    {
      question: "What is the Filipino word for 'love'?",
      options: ["Pag-ibig", "Ganda", "Tiwala", "Bayan"],
      answer: "Pag-ibig",
    },
    {
      question: "Which phrase means 'Good morning' in Filipino?",
      options: ["Magandang umaga", "Kamusta", "Salamat", "Paalam"],
      answer: "Magandang umaga",
    },
    {
      question: "What does 'Kapamilya' mean?",
      options: ["Family member", "Friend", "Neighbor", "Stranger"],
      answer: "Family member",
    },
    {
      question: "What is the term for Filipino slang or colloquial language?",
      options: ["Taglish", "Bisaya", "Hokkien", "Chavacano"],
      answer: "Taglish",
    },
  ],
  Filipino_Traditions: [
    {
      question: "What is the Filipino tradition of 'Pamamanhikan'?",
      options: [
        "Wedding ceremony",
        "Asking for marriage blessing",
        "Family reunion",
        "Harvest festival",
      ],
      answer: "Asking for marriage blessing",
    },
    {
      question: "What is 'Bayanihan' known for?",
      options: [
        "Community cooperation",
        "Religious festival",
        "Filipino dish",
        "Dance form",
      ],
      answer: "Community cooperation",
    },
    {
      question: "What is the traditional Filipino practice of 'Mano'?",
      options: [
        "Handwashing ritual",
        "Gesture of respect to elders",
        "Gift-giving",
        "Dance move",
      ],
      answer: "Gesture of respect to elders",
    },
    {
      question: "What is the Filipino Christmas season called?",
      options: ["Pasko", "Semana Santa", "Ati-Atihan", "Flores de Mayo"],
      answer: "Pasko",
    },
    {
      question: "Which month is the 'Flores de Mayo' festival celebrated?",
      options: ["May", "December", "January", "March"],
      answer: "May",
    },
    {
      question: "What is the term for traditional Filipino tattooing?",
      options: ["Batok", "Tatak", "Sulat", "Pintura"],
      answer: "Batok",
    },
    {
      question: "What is 'Harana'?",
      options: [
        "Traditional Filipino serenade",
        "Fishing technique",
        "Festival dance",
        "Cooking style",
      ],
      answer: "Traditional Filipino serenade",
    },
    {
      question: "What is 'Simbang Gabi'?",
      options: [
        "Pre-dawn mass before Christmas",
        "A cooking method",
        "Traditional dance",
        "Harvest festival",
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
        "Symbolizes hope and light",
        "Traditional food",
        "Dance prop",
        "Musical instrument",
      ],
      answer: "Symbolizes hope and light",
    },
  ],

  Filipino_Geography: [
    {
      question: "Which island is the largest in the Philippines?",
      options: ["Luzon", "Mindoro", "Mindanao", "Palawan"],
      answer: "Luzon",
    },
    {
      question: "What is the highest mountain in the Philippines?",
      options: ["Mount Apo", "Mount Pulag", "Mount Mayon", "Mount Banahaw"],
      answer: "Mount Apo",
    },
    {
      question: "Which body of water lies to the west of the Philippines?",
      options: ["South China Sea", "Philippine Sea", "Celebes Sea", "Sulu Sea"],
      answer: "South China Sea",
    },
    {
      question: "What is the capital city of the Philippines?",
      options: ["Manila", "Cebu City", "Davao City", "Quezon City"],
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
      options: ["Palawan", "Mindoro", "Leyte", "Bohol"],
      answer: "Palawan",
    },
    {
      question: "Which city is known as the 'City of Pines'?",
      options: ["Baguio", "Tagaytay", "Davao", "Iloilo"],
      answer: "Baguio",
    },
    {
      question: "What is the name of the famous volcano located in Albay?",
      options: ["Mayon Volcano", "Taal Volcano", "Pinatubo", "Bulusan"],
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
        "Cagayan River",
        "Pasig River",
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
        "Andrés Bonifacio",
        "Emilio Aguinaldo",
        "José Rizal",
        "Marcelo H. del Pilar",
      ],
      answer: "Andrés Bonifacio",
    },
    {
      question: "Who is the 'Brains of the Philippine Revolution'?",
      options: [
        "Apolinario Mabini",
        "José Rizal",
        "Emilio Aguinaldo",
        "Antonio Luna",
      ],
      answer: "Apolinario Mabini",
    },
    {
      question:
        "Which hero was known as the 'King of the Philippine Literature'?",
      options: [
        "José Rizal",
        "Nick Joaquin",
        "Carlos P. Romulo",
        "Lope K. Santos",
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
        "Julian Felipe",
        "José Rizal",
        "Andrés Bonifacio",
        "Marcelo H. del Pilar",
      ],
      answer: "Julian Felipe",
    },
    {
      question:
        "Who was the youngest Filipino martyr executed during the revolution?",
      options: [
        "Gregorio del Pilar",
        "José Rizal",
        "Andrés Bonifacio",
        "Emilio Jacinto",
      ],
      answer: "Gregorio del Pilar",
    },
    {
      question: "Who was the first Filipino woman doctor?",
      options: [
        "Maria Paz Mendoza-Guazon",
        "Fe del Mundo",
        "Julieta Goco",
        "Hilaria de Aguinaldo",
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
        "A Datu and warrior who defeated Magellan",
        "A revolutionary leader",
        "A poet",
        "A scientist",
      ],
      answer: "A Datu and warrior who defeated Magellan",
    },
  ],
};

export default function QuizFeature() {
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  const categories = Object.keys(quizData);

  const handleCategorySelect = (category) => {
    setSelectedCategory(category);
    setCurrentQuestion(0);
    setScore(0);
    setShowResult(false);
  };

  const questions = selectedCategory ? quizData[selectedCategory] : [];

  const handleAnswer = (selected) => {
    if (selected === questions[currentQuestion].answer) {
      setScore(score + 1);
    }

    const next = currentQuestion + 1;
    if (next < questions.length) {
      setCurrentQuestion(next);
    } else {
      setShowResult(true);
    }
  };

  if (!selectedCategory) {
    return (
      <div className="max-w-xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-6">
          Pumili ng Kategorya (Choose a Category)
        </h2>
        <div className="space-y-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategorySelect(cat)}
              className="bg-green-600 text-white py-2 px-4 rounded w-full hover:bg-green-700"
            >
              {cat.replace(/_/g, " ")}
            </button>
          ))}
        </div>
      </div>
    );
  }

  {Object.keys(quizData).map((category) => (
  <button
    key={category}
    onClick={() => handleCategoryClick(category)}
    className="category-button"
  >
    {category.replace(/_/g, " ")}
  </button>
))}


  const progressPercentage = Math.round(
    (currentQuestion / questions.length) * 100
  );

  return (
    <div className="max-w-xl mx-auto text-center">
      {!showResult ? (
        <div>
          {/* Progress Bar */}
          <div className="progress-container bg-gray-300 h-4 rounded mb-2">
            <div
              className="progress-bar bg-blue-500 h-4 rounded"
              style={{ width: `${progressPercentage}%` }}
            ></div>
          </div>
          <p className="progress-text mb-4">{progressPercentage}% completed</p>

          {/* Question */}
          <h2 className="text-2xl font-bold mb-4">
            {questions[currentQuestion].question}
          </h2>
          <div className="space-y-2">
            {questions[currentQuestion].options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                className="block w-full bg-blue-500 text-white py-2 rounded hover:bg-blue-600"
              >
                {option}
              </button>
            ))}
          </div>
        </div>
      ) : (
        <div>
          <h2 className="text-2xl font-bold mb-4">
            Tapos na ang Quiz! (Quiz Completed!)
          </h2>
          <p className="text-lg mb-6">
            Iyong Score: {score} / {questions.length}
          </p>
          <button
            onClick={() => setSelectedCategory(null)}
            className="bg-gray-600 text-white py-2 px-4 rounded hover:bg-gray-700"
          >
            Pumili ng Ibang Kategorya (Choose Another Category)
          </button>
        </div>
      )}
    </div>
  );
}