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

export const homeCarols = [jingleBells, joyToTheWorld, merryChristmas];

export const cardCarols = {
  family: [jingleBells, santa, merryChristmas],
  popup: [jingleBells, rudolph, silverBells],
  church: [joyToTheWorld, silverBells, whiteChristmas],
  nativity: [joyToTheWorld, merryChristmas, whiteChristmas],
};
