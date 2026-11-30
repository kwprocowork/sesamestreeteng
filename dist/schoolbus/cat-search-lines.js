// Public af_heart recording catalog for the replayable cat search.
export const CAT_SEARCH_LINES=[
 'The cat is hiding somewhere. What should you ask to find the cat?',
 'Cat wants to play hide and seek! Walk onto the yellow spot.',
 'Can you find the cat?', 'Where is the cat?',
 ...['under the bed','on the chair','behind the curtain','inside the basket'].flatMap(where=>[
  'Look '+where+'.','The cat is not '+where+'.','I found the cat '+where+'.',
  'Yes, I can find the cat. It is '+where+'.'
 ])
];
