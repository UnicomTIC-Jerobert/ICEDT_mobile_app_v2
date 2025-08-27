import { createApi } from '../index';

export interface Activity {
  activityId: number;
  lessonId: number;
  title: string;
  sequenceOrder: number;
  contentJson:string;
  activityTypeId: number;
  activityTypeName: string;
  mainActivityId: number;
  mainActivityName: string;
}

interface ActivitiesResponse {
  result: Activity[];
  isError: boolean;
  error: any;
}

export const getActivitiesByLesson = async (lessonId: number): Promise<Activity[]> => {
  try {
    const activitiesApi = createApi<ActivitiesResponse>(`/lessons/${lessonId}/activities`);
    const response = await activitiesApi.get();
    if (!response.isError) {
      return response.result;
    }
    throw new Error('Failed to fetch activities');
  } catch (error) {
    console.error('API Error:', error);
    return [];
  }
};