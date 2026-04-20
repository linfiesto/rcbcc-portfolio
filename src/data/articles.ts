export type Article = {
  id: number;
  title: string;
  slug: string;
  sourceUrl: string;
  path: string;
  publishedAt: string;
  author: string;
  categories: string[];
  thumbnail: string | null;
  excerpt: string;
};

export const articles: Article[] = [
  {
    id: 1,
    title: 'Biblical Sprituality',
    slug: 'biblical-sprituality',
    sourceUrl: 'http://rcbcc.net/christian-walk/biblical-sprituality/',
    path: '/christian-walk/biblical-sprituality',
    publishedAt: '2017-11-25T14:26:41',
    author: 'admin',
    categories: ['Christian-walk'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/bible.jpg',
    excerpt:
      'In November of 1994, Newsweek did a cover story on "The Search for the Sacred". It observed the popularity of spiritual search among modern readers.',
  },
  {
    id: 2,
    title: 'Behold the Crucified Messiah',
    slug: 'behold-the-crucified-messiah',
    sourceUrl: 'http://rcbcc.net/crucifixion/behold-the-crucified-messiah/',
    path: '/crucifixion/behold-the-crucified-messiah',
    publishedAt: '2017-11-25T14:21:14',
    author: 'admin',
    categories: ['Crucifixion'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/golgotha-1.jpg',
    excerpt:
      'Golgotha, the place of crucifixion, is probably a small hill just outside the walls of ancient Jerusalem according to Christian tradition.',
  },
  {
    id: 3,
    title: 'Inter-church Relationship',
    slug: 'inter-church-relationship',
    sourceUrl: 'http://rcbcc.net/relationship/inter-church-relationship/',
    path: '/relationship/inter-church-relationship',
    publishedAt: '2017-11-25T14:05:02',
    author: 'admin',
    categories: ['Relationship'],
    thumbnail: null,
    excerpt:
      'The way a church is governed affects how it relates to other true local churches and shapes practical partnerships in gospel work.',
  },
  {
    id: 4,
    title: 'Coldness in Worship',
    slug: 'coldness-in-worship',
    sourceUrl: 'http://rcbcc.net/worship/coldness-in-worship/',
    path: '/worship/coldness-in-worship',
    publishedAt: '2017-11-25T13:50:45',
    author: 'admin',
    categories: ['Worship'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/empty-seats.jpg',
    excerpt:
      'Coldness and deadness in worship are often discussed between traditions; this article addresses whether that criticism is biblically valid.',
  },
  {
    id: 5,
    title: 'STO. NIÑO – IS IT BIBLICAL?',
    slug: 'sto-nino-is-it-biblical',
    sourceUrl: 'http://rcbcc.net/idolatry/sto-nino-is-it-biblical/',
    path: '/idolatry/sto-nino-is-it-biblical',
    publishedAt: '2017-11-25T13:18:03',
    author: 'admin',
    categories: ['Idolatry', 'Sinulog'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/sinulog.jpg',
    excerpt:
      '"See to it that no one takes you captive through philosophy and empty deception..." A biblical reflection on devotion and idolatry.',
  },
  {
    id: 6,
    title: 'Spiritual Declension',
    slug: 'spiritual-declension',
    sourceUrl: 'http://rcbcc.net/christian-walk/spiritual-declension/',
    path: '/christian-walk/spiritual-declension',
    publishedAt: '2017-11-25T11:56:18',
    author: 'admin',
    categories: ['Christian-walk', 'Struggle'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/dawn.jpg',
    excerpt:
      'Whenever God plants spiritual life in a soul, that seed is meant to abide; this article explores the reality and causes of decline.',
  },
  {
    id: 7,
    title: 'Cebu’s Sinulog Festival – for God’s glory?',
    slug: 'cebus-sinulog-festival-for-gods-glory',
    sourceUrl: 'http://rcbcc.net/idolatry/cebus-sinulog-festival-for-gods-glory/',
    path: '/idolatry/cebus-sinulog-festival-for-gods-glory',
    publishedAt: '2017-11-25T11:51:05',
    author: 'admin',
    categories: ['Idolatry', 'Sinulog'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/sinulog-2.jpg',
    excerpt:
      'The Sinulog is widely viewed as a religious festivity; this article asks if it is truly pleasing and glorifying to God.',
  },
  {
    id: 8,
    title: 'Are you prepared to die?',
    slug: 'are-you-prepared-to-die',
    sourceUrl: 'http://rcbcc.net/death/are-you-prepared-to-die/',
    path: '/death/are-you-prepared-to-die',
    publishedAt: '2017-11-25T11:46:00',
    author: 'admin',
    categories: ['Death'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/cemetery.jpg',
    excerpt:
      'Most people avoid thinking about death. This article addresses why preparation for death is spiritually urgent.',
  },
  {
    id: 9,
    title: 'Repentance',
    slug: 'repentance',
    sourceUrl: 'http://rcbcc.net/repentance/repentance/',
    path: '/repentance/repentance',
    publishedAt: '2017-11-25T11:32:51',
    author: 'admin',
    categories: ['Repentance'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/repentance.png',
    excerpt:
      'Repentance is a response demanded by the gospel and cannot be treated as optional in Christian life and ministry.',
  },
  {
    id: 10,
    title: 'Philippine Slothfulness',
    slug: 'philippine-slothfulness',
    sourceUrl: 'http://rcbcc.net/sloth/philippine-slothfulness/',
    path: '/sloth/philippine-slothfulness',
    publishedAt: '2017-11-25T11:22:50',
    author: 'admin',
    categories: ['Sloth'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/juantamad.jpg',
    excerpt:
      'An examination of slothfulness as a social and spiritual concern in the Philippine context and its moral implications.',
  },
  {
    id: 11,
    title: 'The Atheist’s Option',
    slug: 'the-atheists-option',
    sourceUrl: 'http://rcbcc.net/world/the-atheists-option/',
    path: '/world/the-atheists-option',
    publishedAt: '2017-11-25T11:04:50',
    author: 'admin',
    categories: ['Aethism', 'World'],
    thumbnail: 'http://rcbcc.net/wp-content/uploads/2017/11/aethism-1.jpg',
    excerpt:
      'Many religions confess belief in God, but atheism proposes another path; this article engages that option from a Christian perspective.',
  },
];

export const featuredArticle = articles.find((article) => article.slug === 'sto-nino-is-it-biblical');
