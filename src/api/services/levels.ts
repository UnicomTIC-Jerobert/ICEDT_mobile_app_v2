import { createApi } from '../index'; // Assuming you have an api/index file for base URL

export interface Level {
  levelId: number;
  levelName: string;
  slug: string;
  sequenceOrder: number;
  coverImageUrl: string | null;
}

interface LevelsResponse {
  result: Level[];
  isError: boolean;
  error: any;
}

const levelsApi = createApi<LevelsResponse>('/Levels');

export const getLevels = async (): Promise<Level[]> => {
  try {
    const response = await levelsApi.get();
    if (!response.isError) {
      return response.result;
    }
    throw new Error('Failed to fetch levels');
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};