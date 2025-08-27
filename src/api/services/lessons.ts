import { createApi } from '../index';

export interface Lesson {
  lessonId: number;
  levelId: number;
  lessonName: string;
  description: string;
  sequenceOrder: number;
  lessonImageUrl: string | null;
}

interface LessonsResponse {
  result: Lesson[];
  isError: boolean;
  error: any;
}

export const getLessonsByLevel = async (levelId: number): Promise<Lesson[]> => {
  try {
    const lessonsApi = createApi<LessonsResponse>(`/levels/${levelId}/lessons`);
    const response = await lessonsApi.get();
    if (!response.isError) {
      return response.result;
    }
    throw new Error('Failed to fetch lessons');
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};