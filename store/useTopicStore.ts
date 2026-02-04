import { create } from "zustand";
import { Subtopic, Topic } from "../data/topics";

interface TopicState {
  selectedTopicId: string | null;
  selectedSubtopicId: string | null;
  setSelectedTopic: (topicId: string, subtopicId: string | null) => void;
}

export const useTopicStore = create<TopicState>((set) => ({
  selectedTopicId: null,
  selectedSubtopicId: null,
  setSelectedTopic: (topicId, subtopicId) =>
    set({ selectedTopicId: topicId, selectedSubtopicId: subtopicId }),
}));
