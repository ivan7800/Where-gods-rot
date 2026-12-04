import {finale} from './chapter.js';
import {secondFinale,thirdFinale,fourthFinale,fifthFinale,sixthFinale,seventhFinale,eighthFinale,ninthFinale,tenthFinale,eleventhFinale,twelfthFinale,thirteenthFinale} from './campaign.js';

const chapterClosings = [finale, secondFinale,
  thirdFinale,
  fourthFinale,
  fifthFinale,
  sixthFinale,
  seventhFinale,
  eighthFinale,
  ninthFinale,
  tenthFinale,
  eleventhFinale,
  twelfthFinale,
  thirteenthFinale];

// A fresh tracker on resume prevents replaying the previous chapter's closing note.
export function chapterTransitions(mission) {
  let chapter = mission.number;
  let finished = mission.finished;
  return current => {
    if (current.number > chapter) {
      chapter = current.number;
      return {note: chapterClosings[chapter - 2]};
    }
    if (current.finished && !finished) {
      finished = true;
      return {ending: true};
    }
    return null;
  };
}
