export const topics = [
  { id: 'cinemas', name: 'Cinemas', icon: '🎬', color: 'rose', questions: [
    { id: 'cinemas-1', prompt: 'What is the name of the cowboy in Toy Story?', answer: 'Woody' },
    { id: 'cinemas-2', prompt: 'Which film features a ship called the Black Pearl?', answer: 'Pirates of the Caribbean' },
    { id: 'cinemas-3', prompt: 'What is the name of the kingdom in Frozen?', answer: 'Arendelle' },
  ] },
  { id: 'holidays', name: 'Holidays', icon: '🏖️', color: 'lemon', questions: [
    { id: 'holidays-1', prompt: 'On what date is Halloween celebrated?', answer: 'October 31' },
    { id: 'holidays-2', prompt: 'Diwali is also known as the festival of what?', answer: 'Lights' },
    { id: 'holidays-3', prompt: 'Which red-nosed reindeer guides Santa’s sleigh?', answer: 'Rudolph' },
  ] },
  { id: 'trollmasters', name: 'Trollmasters', icon: '🧌', color: 'moss', questions: [
    { id: 'trollmasters-1', prompt: 'In the classic story, what do trolls hide under?', answer: 'A bridge' },
    { id: 'trollmasters-2', prompt: 'What is the name of the cheerful troll princess in the Trolls films?', answer: 'Poppy' },
    { id: 'trollmasters-3', prompt: 'What is a troll online usually trying to provoke?', answer: 'A reaction or argument' },
  ] },
  { id: 'harsha', name: 'Harsha', icon: '💛', color: 'peach', questions: [
    { id: 'harsha-1', prompt: 'Which letter does the name Harsha start with?', answer: 'H' },
    { id: 'harsha-2', prompt: 'How many letters are in the name Harsha?', answer: 'Six' },
    { id: 'harsha-3', prompt: 'Which letter appears twice in Harsha?', answer: 'A' },
  ] },
  { id: 'geography', name: 'Geography', icon: '🌍', color: 'blue', questions: [
    { id: 'geography-1', prompt: 'Which is the largest ocean on Earth?', answer: 'The Pacific Ocean' },
    { id: 'geography-2', prompt: 'What is the capital city of Japan?', answer: 'Tokyo' },
    { id: 'geography-3', prompt: 'On which continent is the Sahara Desert?', answer: 'Africa' },
  ] },
  { id: 'general-knowledge', name: 'General Knowledge', icon: '💡', color: 'sky', questions: [
    { id: 'general-1', prompt: 'What is the closest star to Earth?', answer: 'The Sun' },
    { id: 'general-2', prompt: 'How many sides does a hexagon have?', answer: 'Six' },
    { id: 'general-3', prompt: 'What is the largest mammal in the world?', answer: 'The blue whale' },
  ] },
  { id: 'music', name: 'Music', icon: '🎵', color: 'lilac', questions: [
    { id: 'music-1', prompt: 'How many strings does a standard guitar have?', answer: 'Six' },
    { id: 'music-2', prompt: 'Which family of instruments does the trumpet belong to?', answer: 'Brass' },
    { id: 'music-3', prompt: 'How many keys does a standard piano have?', answer: 'Eighty-eight' },
  ] },
  { id: 'sports', name: 'Sports', icon: '🏆', color: 'mint', questions: [
    { id: 'sports-1', prompt: 'How many players from one team are on a soccer field?', answer: 'Eleven' },
    { id: 'sports-2', prompt: 'In chess, which piece moves in an L shape?', answer: 'The knight' },
    { id: 'sports-3', prompt: 'How many rings are on the Olympic flag?', answer: 'Five' },
  ] },
] as const

export type Topic = (typeof topics)[number]
export type Question = Topic['questions'][number]

export function findQuestion(questionId: string) {
  for (const topic of topics) {
    const question = topic.questions.find((item) => item.id === questionId)
    if (question) return { topic, question }
  }
  return null
}
