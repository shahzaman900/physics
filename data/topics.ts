// Added 'fill-blank' to types
export type LessonCard = {
  type:
    | "intro"
    | "formula"
    | "example"
    | "quiz"
    | "summary"
    | "calculator"
    | "formula-visual"
    | "graph"
    | "animation"
    | "table"
    | "simulator"
    | "fill-blank"
    | "flashcard";
  title: string;
  content: string;
  image?: string;
  // For Table
  tableHeaders?: string[];
  tableRows?: (string | number)[][];
  // For Quiz
  quizOptions?: { label: string; isCorrect: boolean }[];
  quizExplanation?: string;
  // For FillBlank
  fillParts?: string[];
  fillAnswers?: string[];
};

export type Subtopic = {
  id: string;
  title: string;
  lessonContent?: LessonCard[];
  content?: string;
};

export type Topic = {
  id: string;
  title: string;
  subtopics: Subtopic[];
};

export const topics: Topic[] = [
  {
    id: "chapter-3",
    title: "Chapter 3: Motion",
    subtopics: [
      {
        id: "3.1",
        title: "3.1 Speed",
        lessonContent: [
          {
            type: "intro",
            title: "How Fast? 🐆",
            content:
              "Hello there, young physicist! I'm **Professor Spark**, and today we're going to talk about **SPEED**! \n\nImagine you are riding your bike downhill. It feels fast, right? But even then, you probably aren't as fast as a **Cheetah**! A cheetah can run at 33 m/s! \n\n**Speed** is simply a measure of *how far* something travels in a *particular time*.",
            image: "/professor_spark_cartoon.png",
          },
          {
            type: "formula-visual",
            title: "The Magic Triangle 📐",
            content: "",
            image: "📏",
          },
          {
            type: "intro",
            title: "Formula Recap",
            content:
              "**Remember:**\n*   **D** = Distance (meters)\n*   **S** = Speed (m/s)\n*   **T** = Time (seconds)\n\nCover the letter you want to find to see the formula!",
            image: "💡",
          },
          {
            type: "calculator",
            title: "Speed Calculator 🧮",
            content:
              "Meet **Calc-Bot**! He loves solving speed problems.\n\nType in any two numbers, and he will do the math for you!",
            image: "/robot_calculator_mascot.png",
          },
          {
            type: "table",
            title: "The Great Race 🏁",
            content:
              "Who is faster? A snail or a jet plane? \n\nCheck out the speeds below!",
            image: "/speed_comparison_race_cartoon.png",
            tableHeaders: [
              "Object",
              "Speed (m/s)",
              "Speed (km/h)",
              "Speed (mph)",
            ],
            tableRows: [
              ["Walking quickly", 1.7, 6.1, 3.8],
              ["Sprinting", 10, 36, 22],
              ["Typical speed limit", 14, 50, 31],
              ["Cheetah", 33, 119, 74],
              ["Aeroplane cruising", 255, 918, 570],
              ["Sound in air", 330, 1190, 738],
              ["Light in air", "300,000,000", "1,000,000,000", "670,000,000"],
            ],
          },
          {
            type: "graph",
            title: "Distance-Time Graphs 📈",
            content:
              "We can draw pictures of motion! These are called **Distance-Time Graphs**.\n\n*   **Steep line** = Fast speed\n*   **Shallow line** = Slow speed\n*   **Flat line** = Stopped (Speed is zero!)\n\nTry changing the speed below to see how the line changes!",
            image: "📈",
          },
          {
            type: "intro",
            title: "Graph Cheat Sheet 📝",
            content:
              "Here is a quick cheat sheet for reading graphs. Memorize this shape!",
            image: "/distance_time_graph_slopes_infographic.png",
          },
          {
            type: "simulator",
            title: "Instantaneous vs Average ⏱️",
            content:
              "**Instantaneous Speed** = Speed right NOW.\n\n**Average Speed** = Total Trip Average.\n\nRunning creates *variable* speed, but the average remains steady.",
            image: "🏃",
          },
          {
            type: "animation",
            title: "Relative Motion Race 🏎️",
            content:
              "**Relative Motion** means comparing speeds.\n\n*   Same Direction: **Subtract** speeds.\n*   Opposite Direction: **Add** speeds.\n\nTest it out below!",
            image: "/relative_motion_cars_cartoon.png",
          },
          {
            type: "quiz",
            title: "Relative Motion Quiz 🧠",
            content:
              "Two cars are driving towards each other. One at 50 km/h and one at 20 km/h. What is their relative speed?",
            image: "🚗",
            quizOptions: [
              { label: "30 km/h", isCorrect: false },
              { label: "70 km/h", isCorrect: true },
              { label: "50 km/h", isCorrect: false },
            ],
            quizExplanation:
              "Moving towards each other: Add them up! 50 + 20 = 70.",
          },
        ],
      },
      {
        id: "3.1-flashcards",
        title: "3.1 Key Words Flashcards",
        lessonContent: [
          {
            type: "intro",
            title: "Key Words 🗝️",
            content:
              "Understanding Physics means speaking the language. Flip these cards to learn the definitions!",
            image: "🗣️",
          },
          {
            type: "flashcard",
            title: "Speed",
            content:
              "A measure of how far something travels in a particular time. (m/s)",
            image: "🏃",
          },
          {
            type: "flashcard",
            title: "m/s",
            content:
              "Metres per second. The standard unit calculation for speed in Science.",
            image: "📏",
          },
          {
            type: "flashcard",
            title: "Instantaneous Speed",
            content:
              "The speed of an object at a very specific moment in time (e.g. what a speedometer shows).",
            image: "⏱️",
          },
          {
            type: "flashcard",
            title: "Average Speed",
            content: "Total distance travelled divided by total time taken.",
            image: "➗",
          },
          {
            type: "flashcard",
            title: "Relative Motion",
            content:
              "How fast something appears to be moving compared to another object (like a train moving next to you).",
            image: "🚂",
          },
        ],
      },
      {
        id: "3.1-assess",
        title: "3.1 Assessment Quiz",
        lessonContent: [
          {
            type: "intro",
            title: "Quiz Time! 📝",
            content:
              "You've mastered speed! Let's test your knowledge with 15 challenge questions found in your textbook.",
            image: "🎓",
          },
          // --- EASY ---
          // Q1 Fill
          {
            type: "fill-blank",
            title: "Question 1",
            content: "",
            fillParts: [
              "The rate at which something moves is called ",
              ". It is defined and calculated as the ",
              " travelled (m) divided by the ",
              " taken (s).",
            ],
            fillAnswers: ["speed", "distance", "time"],
          },
          // Q2 Fill
          {
            type: "fill-blank",
            title: "Question 2",
            content: "",
            fillParts: [
              "The unit of speed is m/s, which stands for ",
              " per ",
              ".",
            ],
            fillAnswers: ["metres", "second"],
          },
          // Q3 MC
          {
            type: "quiz",
            title: "Question 3",
            content: "Which of these is the correct formula for Average Speed?",
            quizOptions: [
              { label: "Distance × Time", isCorrect: false },
              { label: "Distance ÷ Time", isCorrect: true },
              { label: "Time ÷ Distance", isCorrect: false },
            ],
            quizExplanation: "Speed = Distance / Time.",
          },
          // Q4 MC
          {
            type: "quiz",
            title: "Question 4",
            content:
              "A motorbike drives 500m in 30s. What is its average speed?",
            quizOptions: [
              { label: "15.0 m/s", isCorrect: false },
              { label: "16.7 m/s", isCorrect: true },
              { label: "530 m/s", isCorrect: false },
            ],
            quizExplanation: "500 ÷ 30 = 16.666... which rounds to 16.7 m/s.",
          },
          // Q5 MC
          {
            type: "quiz",
            title: "Question 5",
            content: "A train travels 160 km in 2.0 hours. What is its speed?",
            quizOptions: [
              { label: "320 km/h", isCorrect: false },
              { label: "80 km/h", isCorrect: true },
              { label: "158 km/h", isCorrect: false },
            ],
            quizExplanation: "160 ÷ 2 = 80 km/h.",
          },
          // --- MEDIUM ---
          // Q6 Fill Definitions
          {
            type: "fill-blank",
            title: "Question 6",
            content: "",
            fillParts: [
              "Your speed at a specific moment in time is called your ",
              " speed. Your speed over a whole journey is called your ",
              " speed.",
            ],
            fillAnswers: ["instantaneous", "average"],
          },
          // Q7 Relative Motion
          {
            type: "quiz",
            title: "Question 7",
            content:
              "Two people walk at the same speed of 1.5 m/s in the SAME direction. What is their relative speed?",
            quizOptions: [
              { label: "3.0 m/s", isCorrect: false },
              { label: "1.5 m/s", isCorrect: false },
              { label: "0 m/s", isCorrect: true },
            ],
            quizExplanation:
              "Same direction: Subtract speeds. 1.5 - 1.5 = 0. They stay side-by-side!",
          },
          // Q8 Calculate Distance
          {
            type: "quiz",
            title: "Question 8",
            content:
              "Sound travels at 330 m/s. How far does thunder travel in 12s?",
            quizOptions: [
              { label: "27.5 m", isCorrect: false },
              { label: "3960 m", isCorrect: true },
              { label: "342 m", isCorrect: false },
            ],
            quizExplanation: "Distance = Speed × Time. 330 × 12 = 3960 meters.",
          },
          // Q9 Graph Slope
          {
            type: "quiz",
            title: "Question 9",
            content: "On a Distance-Time graph, a steep straight line means...",
            quizOptions: [
              { label: "Fast constant speed", isCorrect: true },
              { label: "Slow constant speed", isCorrect: false },
              { label: "Stopped", isCorrect: false },
            ],
          },
          // Q10 Graph Flat
          {
            type: "quiz",
            title: "Question 10",
            content:
              "On a Distance-Time graph, a flat horizontal line means...",
            quizOptions: [
              { label: "Constant speed", isCorrect: false },
              { label: "Stopped", isCorrect: true },
              { label: "Slowing down", isCorrect: false },
            ],
          },
          // --- HARD ---
          // Q11 Calculation
          {
            type: "quiz",
            title: "Question 11",
            content:
              "A standard speed limit is 31 m/s. A car travels 20m in 0.50s. Was it speeding?",
            quizOptions: [
              { label: "Yes (40 m/s)", isCorrect: true },
              { label: "No (10 m/s)", isCorrect: false },
              { label: "No (40 m/s)", isCorrect: false },
            ],
            quizExplanation:
              "20 ÷ 0.5 = 40 m/s. 40 > 31, so YES it was speeding!",
          },
          // Q12 Relative Motion Plane
          {
            type: "fill-blank",
            title: "Question 12",
            content: "",
            fillParts: [
              "An airplane travels at 900 km/h. It has a tailwind (from behind) of 110 km/h. Its total speed relative to the ground is ",
              " km/h.",
            ],
            fillAnswers: ["1010"],
          },
          // Q13 Unit Conversion (Logic)
          {
            type: "quiz",
            title: "Question 13",
            content:
              "Which is faster? 10 m/s or 36 km/h? (Hint: check the Table of Speeds in the lesson)",
            quizOptions: [
              { label: "10 m/s is faster", isCorrect: false },
              { label: "36 km/h is faster", isCorrect: false },
              { label: "They are the same", isCorrect: true },
            ],
            quizExplanation: "10 m/s is equal to exactly 36 km/h.",
          },
          // Q14 Concept
          {
            type: "fill-blank",
            title: "Question 14",
            content: "",
            fillParts: [
              "Relative motion depends on direction. If cars move towards each other, we ",
              " their speeds. If they move away from each other, we also ",
              " their speeds to find the gap opening rate.",
            ],
            fillAnswers: ["add", "add"],
          },
          // Q15 Hard Calc
          {
            type: "quiz",
            title: "Question 15",
            content:
              "A cheetah runs 100m in 3 seconds. Usain Bolt runs 100m in 9.58 seconds. Approximately how many times faster is the cheetah?",
            quizOptions: [
              { label: "2x faster", isCorrect: false },
              { label: "3x faster", isCorrect: true },
              { label: "10x faster", isCorrect: false },
            ],
            quizExplanation:
              "Cheetah Speed ≈ 33 m/s. Bolt Speed ≈ 10.4 m/s. 33 ÷ 10.4 ≈ 3.17.",
          },
        ],
      },
      { id: "3.2", title: "3.2 Motion Graphs" },
      { id: "3.3", title: "3.3 Pressure in Gases" },
      { id: "3.4", title: "3.4 Pressure in Liquids" },
      { id: "3.5", title: "3.5 Pressure on Solid" },
      { id: "3.6", title: "3.6 Turning Forces" },
      { id: "3.7", title: "3.7 Chapter Summary" },
    ],
  },
  {
    id: "chapter-4",
    title: "Chapter 4: Pressure",
    subtopics: [{ id: "4.1", title: "4.1 Intro to Pressure" }],
  },
];
