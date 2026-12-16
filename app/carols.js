function carol(title, filename) {
  return { title, file: `/carols/${filename}.wav` };
}

const jingleBells = carol('징글벨', 'jingle-bells');
const silentNight = carol('고요한 밤 거룩한 밤', 'silent-night');
const deckTheHalls = carol('Deck the Halls', 'deck-the-halls');

export const homeCarols = [jingleBells, silentNight, deckTheHalls];

export const cardCarols = {
  family: [
    jingleBells,
    carol('We Wish You a Merry Christmas', 'we-wish-you-a-merry-christmas'),
    carol('O Christmas Tree', 'o-christmas-tree'),
  ],
  popup: [
    deckTheHalls,
    carol('기쁘다 구주 오셨네', 'joy-to-the-world'),
    carol('Good King Wenceslas', 'good-king-wenceslas'),
  ],
  church: [
    silentNight,
    carol('참 반가운 성도여', 'o-come-all-ye-faithful'),
    carol('천사들의 노래가', 'angels-we-have-heard-on-high'),
  ],
  nativity: [
    carol('저 들 밖에 한밤중에', 'the-first-noel'),
    carol('그 어린 주 예수', 'away-in-a-manger'),
    carol('God Rest Ye Merry, Gentlemen', 'god-rest-ye-merry-gentlemen'),
  ],
};
