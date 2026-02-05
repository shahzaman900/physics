// Added 'simulator' to types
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
    | "simulator";
  title: string;
  content: string; // Markdown supported
  image?: string;
  // For Table
  tableHeaders?: string[];
  tableRows?: (string | number)[][];
  // For Quiz
  quizOptions?: { label: string; isCorrect: boolean }[];
  quizExplanation?: string;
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
            image: "/professor_spark_cartoon.png", // NEW: Professor Spark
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
            image: "/robot_calculator_mascot.png", // NEW: Calc-Bot
          },
          {
            type: "table",
            title: "The Great Race 🏁",
            content:
              "Who is faster? A snail or a jet plane? \n\nCheck out the speeds below!",
            image: "/speed_comparison_race_cartoon.png", // NEW: Speed Comparison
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
            image: "/relative_motion_cars_cartoon.png", // NEW: Relative Cars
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
