// One short, answer-free cue per oral turn. All lines use cached af_heart audio.
export const ORAL_GUIDANCE_LINES = {
  item: 'What is it?',
  see: 'What can you see?',
  find: 'What did you find?',
  locate: 'Where did you find it?',
  ask: 'What should you ask now?',
  catAsk: 'What should you ask now?',
  catTell: 'What did you see there?',
  body: 'Which body part did you move?',
  food: 'What does Baby want?',
  choice: 'What do you want?',
  comparison: 'How are they different?',
  story: 'What happened?',
  stationery: 'What did you use?',
  gallery: 'Who can you see?',
  show: 'Tell me one thing you liked. Take your time.',
  picture: 'Tell me about your picture. Take your time.'
};

export function oralGuidance(lesson, phase, model='', context='') {
  const lines=ORAL_GUIDANCE_LINES;
  if(phase==='easy-show')return lesson==='phonics'?lines.picture:lines.show;
  if(context==='guess')return lines.item;
  if(context==='describe')return lines.see;
  if(phase==='ask'||model.trim().endsWith('?'))return lines.ask;
  if(lesson==='ball'||(lesson==='cat'&&/^I found/i.test(model)))return lines.locate;
  if(lesson==='cat')return lines.catTell;
  if(lesson==='letters')return lines.find;
  if(lesson==='wants')return context==='choice'?lines.choice:context==='name'?lines.item:lines.food;
  if(lesson==='mac-e5ffd6e65424dd64'||lesson==='phonics')return lines.item;
  if(lesson==='mac-02e90911c657d5ac')return context==='show'?lines.stationery:lines.item;
  if(lesson==='mac-4b9930fabacb03a0')return lines.gallery;
  return lines[lesson]||lines.story;
}
