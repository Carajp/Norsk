import { CourseLocation } from '../types';
import { resolveLocation } from '../data/course';

const LOCATION_STORAGE_KEY = 'lunde_norsk_last_location_v1';

export function loadLastLocation(): CourseLocation {
  try {
    const raw = localStorage.getItem(LOCATION_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CourseLocation>;
      const resolved = resolveLocation(parsed);
      return {
        languageId: resolved.course.id,
        levelId: resolved.level.id,
        stageId: resolved.stage.id,
        topicId: resolved.topic.id,
      };
    }
  } catch {
    // Fall back to default location
  }
  const fallback = resolveLocation(null);
  return {
    languageId: fallback.course.id,
    levelId: fallback.level.id,
    stageId: fallback.stage.id,
    topicId: fallback.topic.id,
  };
}

export function saveLastLocation(location: CourseLocation): void {
  try {
    localStorage.setItem(LOCATION_STORAGE_KEY, JSON.stringify(location));
  } catch {
    // Ignore storage quota issues
  }
}
