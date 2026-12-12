const task = (name, word, action, prompt, sentence, reply, effect, icon, alternatives = []) => ({
  name, word, action, prompt, sentence, reply, effect, icon, alternatives, kind: 'story'
});

export const KITE_KING = {
  id: 'mac-ad1d65c2e45a5329',
  title: 'Kite and King',
  setting: 'garden',
  adventure: true,
  intro: 'Welcome to the royal meadow! Help the children greet the king, fly a kite, kick a ball, and hop with four kangaroos.',
  ending: 'You waved to the king, flew a kite, kicked the ball, and hopped with four kangaroos!',
  beats: [
    task('The king’s throne', 'king', 'Tap the king to wave hello.',
      'What do you see on the throne?', 'I see a king.',
      'The king waves back. Look at his golden crown!', 'kite-king', '👑', ['It is a king.', 'I can see a king.']),
    task('Kite meadow', 'kite', 'Tap the reel to fly the kite.',
      'What is flying above the meadow?', 'I see a kite.',
      'Up it goes! Follow the bows on its tail.', 'kite-flight', '🪁', ['It is a kite.', 'I can see a kite.']),
    task('Key and kicking lawn', 'key', 'Tap the golden key to open the goal and kick the ball.',
      'What opened the goal? Or tell us what you can do with the ball.',
      'I see a key.', 'The key opened the goal. Kick, kick! The ball rolled right through.',
      'kite-kick', '🔑', ['I can see a key.', 'I can kick the ball.', 'Kick the ball!', 'I can see a ball!']),
    task('Kangaroo clearing', 'kangaroo', 'Tap a kangaroo and hop along. Count four little hops.',
      'What animal do you see? How many can you count?', 'I see a kangaroo.',
      'Four kangaroos! Say the K words with us. King, kick, kite, key!',
      'kite-hop', '🦘', ['I can see a kangaroo.', 'I see four kangaroos.'])
  ]
};

export const KITE_TELL = {
  prompt: 'Tell your grown-up one thing you saw in the meadow. You can also tell them what you did.',
  sentence: 'I saw four kangaroos. I hopped with them.',
  support: 'Tell your grown-up one thing you saw. You can add one thing you did.'
};

export const KITE_HOSTS = [
  {name: 'Rowan, the meadow guide', job: 'read', lines: ['What is on the king’s head?']},
  {name: 'Jun, the kite flyer', job: 'read', lines: ['Can you spot the bows on the kite’s tail?']},
  {name: 'Bea, the goalkeeper', job: 'read', lines: ['What could you do with the ball?']},
  {name: 'Tansy, the animal keeper', job: 'read', lines: ['Can you count the kangaroos with me? One, two, three, four.']}
];

export const KITE_SCENERY = {
  crown: 'Look at the bright crown. The gold points shine in the sun.',
  pond: 'The reeds grow beside the water. Can you spot the lily pads?'
};
