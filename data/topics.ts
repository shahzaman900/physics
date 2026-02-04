export type Topic = {
  id: string;
  title: string;
  subtopics: Subtopic[];
};

export type Subtopic = {
  id: string;
  title: string;
  content?: string; // Placeholder for now
};

export const topics: Topic[] = [
  {
    id: "motion",
    title: "3. Motion",
    subtopics: [
      { id: "speed", title: "Speed and Velocity" },
      { id: "average-speed", title: "Average Speed Calculations" },
      { id: "relative-speed", title: "Relative Speed" },
      { id: "distance-time-graphs", title: "Distance-Time Graphs" },
    ],
  },
  {
    id: "pressure",
    title: "4. Pressure",
    subtopics: [
      { id: "gas-pressure", title: "Gas Pressure" },
      { id: "atmospheric-pressure", title: "Atmospheric Pressure" },
      { id: "liquid-pressure", title: "Pressure in Liquids" },
      { id: "pressure-effects", title: "Effects of Pressure" },
    ],
  },
];
