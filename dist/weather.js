const stage = (name, word, action, prompt, sentence, reply, effect, icon) => ({
  name, word, action, prompt, sentence, reply, effect, icon, kind: 'story'
});

export const WEATHER = {
  id: 'mac-a0bba63812466406',
  title: 'Weather: Rain or Shine',
  setting: 'garden',
  adventure: true,
  intro: 'Help Pip the duck get ready for a rainy walk. Look up and see how the sky changes.',
  ending: 'You helped Pip get ready for the rain and found a rainbow!',
  beats: [
    stage('Weather window', 'rain', 'Tap the blue shutter to look outside.',
      'Is it sunny today?', 'No, it is rainy today.', 'The clouds are here. Let us get ready for our walk.', 'weather-window', '🌧️'),
    stage('Boots and coat porch', 'umbrella', 'Tap the red umbrella to open it for Pip.',
      'What do you need?', 'I need my umbrella.', 'Boots and coat on. Your umbrella can keep the rain off your head.', 'weather-gear', '☂️'),
    stage('Puddle path', 'puddle', 'Tap the puddle to splash with Pip.',
      'What can you do in the puddle?', 'I can splash in the puddle.', 'Splash, splash! Look at the little rings in the water.', 'weather-splash', '💦'),
    stage('Rainbow bridge', 'rainbow', 'Tap the sun wheel and watch the sky.',
      'Ask your grown-up if they can see the rainbow.', 'Can you see the rainbow?', 'Look, the sun came out! The rainbow has so many colors.', 'weather-rainbow', '🌈')
  ]
};

export const WEATHER_PICTURES = {
  rainy: {name: 'Rainy Day', sentence: 'I see the rain.', line: 'Look at the rain and the boots. What can you see?'},
  sunny: {name: 'Sunny Day', sentence: 'It is sunny today.', line: 'Point to the sun. What is the weather like today?'},
  snowy: {name: 'Snowy Day', sentence: 'It is snowy today.', line: 'Point to the snowman. Can you see the snow on the trees?'}
};

export const WEATHER_TELL = {
  prompt: 'Tell your grown-up what happened to the sky. You can also tell what you did in the rain.',
  sentence: 'It is sunny today. I can see a rainbow.',
  support: 'Try a sentence about the sky. You can add one about your umbrella, boots or puddle.'
};

export const WEATHER_HOSTS = [
  {name: 'Weather teacher', job: 'read', lines: ['Look up and tell me what you notice about the sky.']},
  {name: 'Rain gear helper', job: 'read', lines: ['Point to the boots. What else could help in the rain?']},
  {name: 'Puddle guide', job: 'read', lines: ['There is water on the path. Can you find the puddle?']},
  {name: 'Sky watcher', job: 'read', lines: ['Point to the rainbow. What colors can you see?']}
];
