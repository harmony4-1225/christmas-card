function carol(title, filename) {
  return { title, file: `/carols/${filename}.wav` };
}

const jingleBells = carol('Jingle Bells', 'jingle-bells');
const joyToTheWorld = carol('Joy to the World', 'joy-to-the-world');
const merryChristmas = carol('We Wish You a Merry Christmas', 'we-wish-you-a-merry-christmas');
const silverBells = { title: 'Silver Bells', artist: 'Charles Billingsley Big Band', youtubeId: 'g8BvoPIovVA' };
const santa = { title: 'Santa Claus Is Comin’ to Town', artist: 'Jazz at Lincoln Center Orchestra', youtubeId: '4uvEK-e1Nac' };
const rudolph = { title: 'Rudolph the Red-Nosed Reindeer', artist: 'Big Band Christmas', youtubeId: 'EhVIYzvGzys' };
const whiteChristmas = { title: 'White Christmas', artist: 'Sárközy Collective', vimeoId: '1038019735' };
const silentNight = carol('고요한 밤 거룩한 밤', 'silent-night');
const firstNoel = carol('저 들 밖에 한밤중에', 'the-first-noel');
const awayInAManger = carol('그 어린 주 예수', 'away-in-a-manger');

export const homeCarols = [jingleBells, joyToTheWorld, merryChristmas];

export const cardCarols = {
  family: [jingleBells, santa, merryChristmas],
  popup: [jingleBells, rudolph, silverBells],
  church: [silentNight, firstNoel, awayInAManger],
  nativity: [joyToTheWorld, merryChristmas, whiteChristmas],
};
