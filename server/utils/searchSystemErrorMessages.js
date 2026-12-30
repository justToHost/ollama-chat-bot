
import systemErrorMessages from "../systemErrorMessages.js";

export const searchSystemErrorMessages = (q) => {
  const query = q.toLowerCase().trim();

  const words = query
    .split(/\s+/)
    .filter(w => w.length > 1);

  const scoredResults = systemErrorMessages.map(data => {
    let score = 0;

    const dari = data.question_dari?.toLowerCase() || "";
    const tags = data.tags?.map(tag => tag.toLowerCase()) || [];
    const title = data.user_friendly_title?.toLowerCase() || "";
    const english = data.question_english?.toLowerCase() || "";
    const error = data.error_signature?.toLowerCase() || "";

    words.forEach(word => {
      if (dari.includes(word)) score += 3;
      if (tags.some(tag => tag.includes(word))) score += 2;
      if (title.includes(word)) score += 2;
      if (english.includes(word)) score += 1;
      if (error.includes(word)) score += 1;
    });

    if (dari.includes(query)) score += 5;

    return { ...data, score };
  });

  const results = scoredResults
    .filter(item => item.score > 1)
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

    if (results.length > 0) {
    return results;
  }

  return systemErrorMessages;
};