// Source flow: ballet yellow-spot arrival; taekwondo instruction -> demo -> child turn -> reaction.
export const STAGE_SECONDS=4.8;
export const STAGE_LINES={start:'Our adventure has four little stages. Walk to the yellow spot. Watch first, then try your sentence. We will see what happens together.',walk:'Walk to the yellow spot when you are ready. You can explore on the way.',watch:'Watch what happens first.',turn:'Now it is your turn. Think about what happened and tell your friend. You can choose Next or skip.',result:'Look what happens next!',done:'Four lovely stages! Tell your grown-up one thing about your adventure.'};
export const isStageReady=(campus,s)=>!s.isGuide&&campus.guided&&s.index===campus.completed.size;
