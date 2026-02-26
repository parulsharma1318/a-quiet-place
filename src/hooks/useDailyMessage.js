import { useMemo } from 'react';
import { messages } from '../data/messages';

export const useDailyMessage = () => {
  const dailyMessage = useMemo(() => {
    const today = new Date();
    // Use date string to get consistent message for the whole day
    const dateString = `${today.getFullYear()}-${today.getMonth()}-${today.getDate()}`;
    let hash = 0;
    for (let i = 0; i < dateString.length; i++) {
      const char = dateString.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash = hash & hash;
    }
    const index = Math.abs(hash) % messages.length;
    return messages[index];
  }, []);

  return dailyMessage;
};