import { create } from "zustand";
import { Subtopic, Topic } from "../data/topics";

interface TopicState {
  selectedTopicId: string | null;
  selectedSubtopicId: string | null;
  setSelectedTopic: (topicId: string, subtopicId: string | null) => void;

  // Gamification
  xp: number;
  lastReward: { amount: number; label: string; id: number } | null; // id works as a trigger
  addXp: (amount: number, label: string) => void;
}

export const useTopicStore = create<TopicState>((set) => ({
  selectedTopicId: null,
  selectedSubtopicId: null,
  setSelectedTopic: (topicId, subtopicId) =>
    set({ selectedTopicId: topicId, selectedSubtopicId: subtopicId }),

  xp: 0,
  lastReward: null,
  addXp: (amount, label) =>
    set((state) => ({
      xp: state.xp + amount,
      lastReward: { amount, label, id: Date.now() },
    })),
}));
