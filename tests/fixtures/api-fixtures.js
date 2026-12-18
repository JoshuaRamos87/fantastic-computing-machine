/**
 * Realistic FxTwitter and VxTwitter API response fixtures for deterministic acceptance tests.
 */

const AVATAR_URL = 'https://pbs.twimg.com/profile_images/1000/avatar_normal.png';
const THUMB_URL = 'https://pbs.twimg.com/ext_tw_video_thumb/1001/pu/img/thumb.png';

function fxSingleVideo(id = '1890000000000000001') {
  return {
    code: 200,
    message: 'OK',
    tweet: {
      id,
      text: 'Checking out this awesome portrait video clip #testing',
      author: {
        name: 'Test Creator',
        screen_name: 'testcreator',
        avatar_url: AVATAR_URL,
      },
      media: {
        videos: [
          {
            type: 'video',
            width: 720,
            height: 1280,
            duration: 24,
            thumbnail_url: THUMB_URL,
            url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/720x1280/high.mp4`,
            variants: [
              {
                content_type: 'application/x-mpegURL',
                url: `https://video.twimg.com/ext_tw_video/${id}/pu/pl/master.m3u8`,
              },
              {
                content_type: 'video/mp4',
                bitrate: 632000,
                url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/360x640/low.mp4`,
              },
              {
                content_type: 'video/mp4',
                bitrate: 950000,
                url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/540x960/mid.mp4`,
              },
              {
                content_type: 'video/mp4',
                bitrate: 2176000,
                url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/720x1280/high.mp4`,
              },
            ],
          },
        ],
      },
    },
  };
}

function fxLandscapeVideo(id = '1890000000000000002') {
  return {
    code: 200,
    message: 'OK',
    tweet: {
      id,
      text: 'Wide 1080p landscape demo',
      author: {
        name: 'Wide Creator',
        screen_name: 'widecreator',
        avatar_url: AVATAR_URL,
      },
      media: {
        videos: [
          {
            type: 'video',
            width: 1920,
            height: 1080,
            duration: 10,
            thumbnail_url: THUMB_URL,
            variants: [
              {
                content_type: 'video/mp4',
                bitrate: 2176000,
                url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/1280x720/hd.mp4`,
              },
              {
                content_type: 'video/mp4',
                bitrate: 6000000,
                url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/1920x1080/fhd.mp4`,
              },
            ],
          },
        ],
      },
    },
  };
}

function fxMultiVideo(id = '1890000000000000003') {
  return {
    code: 200,
    message: 'OK',
    tweet: {
      id,
      text: 'Two clips in one post',
      author: {
        name: 'Multi Poster',
        screen_name: 'multiposter',
        avatar_url: AVATAR_URL,
      },
      media: {
        videos: [
          {
            type: 'video',
            width: 720,
            height: 1280,
            duration: 18,
            thumbnail_url: THUMB_URL,
            variants: [
              {
                content_type: 'video/mp4',
                bitrate: 2176000,
                url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/720x1280/clip1.mp4`,
              },
            ],
          },
          {
            type: 'gif',
            width: 480,
            height: 480,
            duration: 2,
            thumbnail_url: THUMB_URL,
            variants: [
              {
                content_type: 'video/mp4',
                bitrate: 0,
                url: `https://video.twimg.com/tweet_video/${id}_clip2.mp4`,
              },
            ],
          },
        ],
      },
    },
  };
}

function fxGifPost(id = '1890000000000000004') {
  return {
    code: 200,
    message: 'OK',
    tweet: {
      id,
      text: 'Reaction GIF post',
      author: {
        name: 'GIF Maker',
        screen_name: 'gifmaker',
        avatar_url: AVATAR_URL,
      },
      media: {
        videos: [
          {
            type: 'gif',
            width: 320,
            height: 240,
            duration: 1,
            thumbnail_url: THUMB_URL,
            variants: [
              {
                content_type: 'video/mp4',
                bitrate: 0,
                url: `https://video.twimg.com/tweet_video/${id}.mp4`,
              },
            ],
          },
        ],
      },
    },
  };
}

function fxQuotedVideo(id = '1890000000000000005') {
  return {
    code: 200,
    message: 'OK',
    tweet: {
      id,
      text: 'Look at this quoted clip!',
      author: {
        name: 'Quoter',
        screen_name: 'quoter',
        avatar_url: AVATAR_URL,
      },
      media: {},
      quote: {
        id: '1890000000000000099',
        text: 'Original quoted video caption',
        author: {
          name: 'Original Author',
          screen_name: 'origauthor',
          avatar_url: AVATAR_URL,
        },
        media: {
          videos: [
            {
              type: 'video',
              width: 720,
              height: 1280,
              duration: 12,
              thumbnail_url: THUMB_URL,
              variants: [
                {
                  content_type: 'video/mp4',
                  bitrate: 1800000,
                  url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/720x1280/quoted.mp4`,
                },
              ],
            },
          ],
        },
      },
    },
  };
}

function fxHlsOnly(id = '1890000000000000006') {
  return {
    code: 200,
    message: 'OK',
    tweet: {
      id,
      text: 'Live broadcast replay (HLS only)',
      author: {
        name: 'Broadcaster',
        screen_name: 'broadcaster',
        avatar_url: AVATAR_URL,
      },
      media: {
        videos: [
          {
            type: 'video',
            width: 1280,
            height: 720,
            duration: 3600,
            thumbnail_url: THUMB_URL,
            url: `https://video.twimg.com/ext_tw_video/${id}/pu/pl/live.m3u8`,
            variants: [
              {
                content_type: 'application/x-mpegURL',
                url: `https://video.twimg.com/ext_tw_video/${id}/pu/pl/live.m3u8`,
              },
            ],
          },
        ],
      },
    },
  };
}

function fxPhotoGallery(id = '1890000000000000007') {
  return {
    code: 200,
    message: 'OK',
    tweet: {
      id,
      text: 'Two crisp photos from the trip',
      author: {
        name: 'Photographer',
        screen_name: 'photog',
        avatar_url: AVATAR_URL,
      },
      media: {
        photos: [
          {
            url: `https://pbs.twimg.com/media/${id}_1.jpg?name=medium`,
            width: 1200,
            height: 800,
            altText: 'Mountain sunrise view',
          },
          {
            url: `https://pbs.twimg.com/media/${id}_2.jpg?name=large`,
            width: 1600,
            height: 1200,
            altText: 'Lake reflection at dusk',
          },
        ],
      },
    },
  };
}

function fxTextOnly(id = '1890000000000000008') {
  return {
    code: 200,
    message: 'OK',
    tweet: {
      id,
      text: 'Just a plain text post with no attachments.',
      author: {
        name: 'Text Author',
        screen_name: 'textauthor',
        avatar_url: AVATAR_URL,
      },
      media: {},
    },
  };
}

function vxVideoFallback(id = '1890000000000000009') {
  return {
    tweetID: id,
    user_name: 'Backup User',
    user_screen_name: 'backupuser',
    user_profile_image_url: AVATAR_URL,
    text: 'Recovered cleanly via VxTwitter backup endpoint',
    media_extended: [
      {
        type: 'video',
        url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/720x1280/vx_backup.mp4`,
        thumbnail_url: THUMB_URL,
        duration_millis: 15000,
        size: { width: 720, height: 1280 },
      },
    ],
  };
}

function fxV2TextOnly(id = '1990000000000000001') {
  const rawStr = 'First paragraph with a link https://t.co/abc123 and @mention\n\nSecond paragraph with #XViewer and bold text.';
  const urlStart = rawStr.indexOf('https://t.co/abc123');
  const mentionStart = rawStr.indexOf('@mention');
  const tagStart = rawStr.indexOf('#XViewer');
  const boldStart = rawStr.indexOf('bold text');
  return {
    code: 200,
    status: {
      id,
      url: `https://x.com/writer/status/${id}`,
      text: rawStr,
      raw_text: {
        text: rawStr,
        display_text_range: [0, rawStr.length],
        facets: [
          {
            type: 'url',
            indices: [urlStart, urlStart + 'https://t.co/abc123'.length],
            original: 'https://t.co/abc123',
            replacement: 'https://example.com/guide',
            display: 'example.com/guide',
          },
          {
            type: 'mention',
            indices: [mentionStart, mentionStart + '@mention'.length],
          },
          {
            type: 'hashtag',
            indices: [tagStart, tagStart + '#XViewer'.length],
          },
          {
            type: 'bold',
            indices: [boldStart, boldStart + 'bold text'.length],
          },
        ],
      },
      created_at: 'Mon Nov 02 15:30:00 +0000 2026',
      created_timestamp: 1793633400,
      likes: 12450,
      reposts: 2300,
      replies: 418,
      views: 185000,
      bookmarks: 950,
      author: {
        name: 'Thread Writer',
        screen_name: 'writer',
        avatar_url: AVATAR_URL,
      },
      media: {},
    },
    thread: null,
    author: {
      name: 'Thread Writer',
      screen_name: 'writer',
      avatar_url: AVATAR_URL,
    },
  };
}

function fxV2ThreadFromRoot(
  id1 = '1990000000000000011',
  id2 = '1990000000000000012',
  id3 = '1990000000000000013'
) {
  const author = {
    name: 'Chain Author',
    screen_name: 'chainauthor',
    avatar_url: AVATAR_URL,
  };
  const post1 = {
    id: id1,
    text: '1/ Starting a full breakdown thread from the very top tweet!',
    created_timestamp: 1793630000,
    likes: 5400,
    reposts: 890,
    replies: 120,
    views: 92000,
    author,
    media: {},
  };
  const post2 = {
    id: id2,
    text: '2/ Here is the diagram photo attached to the second post in the chain.',
    created_timestamp: 1793630060,
    likes: 1800,
    reposts: 240,
    replies: 35,
    author,
    media: {
      photos: [
        {
          url: `https://pbs.twimg.com/media/${id2}_diagram.jpg?name=medium`,
          width: 1400,
          height: 900,
          altText: 'Architecture diagram',
        },
      ],
    },
  };
  const post3 = {
    id: id3,
    text: '3/ And finally a short demo video clip wrapping up the thread.',
    created_timestamp: 1793630120,
    likes: 3100,
    reposts: 410,
    replies: 64,
    author,
    media: {
      videos: [
        {
          type: 'video',
          width: 1280,
          height: 720,
          duration: 12,
          thumbnail_url: THUMB_URL,
          url: `https://video.twimg.com/ext_tw_video/${id3}/pu/vid/avc1/1280x720/demo.mp4`,
          formats: [
            {
              container: 'mp4',
              codec: 'h264',
              width: 640,
              height: 360,
              bitrate: 632000,
              size: 1024000,
              url: `https://video.twimg.com/ext_tw_video/${id3}/pu/vid/avc1/640x360/demo_low.mp4`,
            },
            {
              container: 'mp4',
              codec: 'h264',
              width: 1280,
              height: 720,
              bitrate: 2176000,
              size: 3145728,
              url: `https://video.twimg.com/ext_tw_video/${id3}/pu/vid/avc1/1280x720/demo.mp4`,
            },
          ],
        },
      ],
    },
  };
  return {
    code: 200,
    status: post1,
    thread: [post1, post2, post3],
    author,
  };
}

function fxV2ThreadMultiVideo(
  id1 = '1990000000000000021',
  id2 = '1990000000000000022'
) {
  const author = {
    name: 'Clip Threader',
    screen_name: 'clipthreader',
    avatar_url: AVATAR_URL,
  };
  const post1 = {
    id: id1,
    text: 'Part 1: First video clip in this chain',
    created_timestamp: 1793631000,
    author,
    media: {
      videos: [
        {
          type: 'video',
          width: 720,
          height: 1280,
          duration: 14,
          thumbnail_url: THUMB_URL,
          formats: [
            {
              container: 'mp4',
              width: 720,
              height: 1280,
              bitrate: 2176000,
              url: `https://video.twimg.com/ext_tw_video/${id1}/pu/vid/avc1/720x1280/part1.mp4`,
            },
          ],
        },
      ],
    },
  };
  const post2 = {
    id: id2,
    text: 'Part 2: Second video clip in this chain',
    created_timestamp: 1793631060,
    author,
    media: {
      videos: [
        {
          type: 'video',
          width: 1920,
          height: 1080,
          duration: 8,
          thumbnail_url: THUMB_URL,
          formats: [
            {
              container: 'mp4',
              width: 1920,
              height: 1080,
              bitrate: 5000000,
              url: `https://video.twimg.com/ext_tw_video/${id2}/pu/vid/avc1/1920x1080/part2.mp4`,
            },
          ],
        },
      ],
    },
  };
  return {
    code: 200,
    status: post1,
    thread: [post1, post2],
    author,
  };
}

function fxV2ThreadWithTombstone(
  id1 = '1990000000000000031',
  id3 = '1990000000000000033'
) {
  const author = {
    name: 'Archive User',
    screen_name: 'archiveuser',
    avatar_url: AVATAR_URL,
  };
  const post1 = {
    id: id1,
    text: 'Opening post before a deleted reply',
    author,
    media: {},
  };
  const tomb = {
    type: 'tombstone',
    id: '1990000000000000032',
    text: 'This post was deleted by the author.',
  };
  const post3 = {
    id: id3,
    text: 'Closing post after the gap',
    author,
    media: {},
  };
  return {
    code: 200,
    status: post3,
    thread: [post1, tomb, post3],
    author,
  };
}

function fxV2MixedMedia(id = '1990000000000000040') {
  const status = {
    id,
    text: 'Mixed post with both a video and a photo attached!',
    created_timestamp: 1793634000,
    author: {
      name: 'Mixed Creator',
      screen_name: 'mixedcreator',
      avatar_url: AVATAR_URL,
    },
    media: {
      videos: [
        {
          type: 'video',
          width: 1280,
          height: 720,
          duration: 9,
          thumbnail_url: THUMB_URL,
          formats: [
            {
              container: 'mp4',
              width: 1280,
              height: 720,
              bitrate: 2000000,
              url: `https://video.twimg.com/ext_tw_video/${id}/pu/vid/avc1/1280x720/mixed.mp4`,
            },
          ],
        },
      ],
      photos: [
        {
          url: `https://pbs.twimg.com/media/${id}_still.jpg?name=medium`,
          width: 1000,
          height: 750,
          altText: 'Behind the scenes still',
        },
      ],
    },
  };
  return {
    code: 200,
    status,
    thread: [status],
    author: status.author,
  };
}

function fxV2PollAndArticle(id = '1990000000000000050') {
  const status = {
    id,
    text: 'Long-form note plus poll and community context',
    created_timestamp: 1793635000,
    replying_to: {
      screen_name: 'parentuser',
      status: '1990000000000000049',
    },
    author: {
      name: 'Editorial Author',
      screen_name: 'editorial',
      avatar_url: AVATAR_URL,
    },
    poll: {
      choices: [
        { label: 'Option Alpha', count: 720, percentage: 72 },
        { label: 'Option Beta', count: 280, percentage: 28 },
      ],
      total_votes: 1000,
      ends_at: '2026-11-05T00:00:00Z',
      time_left_en: 'Final results',
    },
    article: {
      title: 'Deep Dive into Client-Side Media PWAs',
      preview_text: 'How offline PWAs parse media cleanly.',
      content: {
        blocks: [
          { type: 'header-two', text: 'Key Takeaways' },
          { type: 'unstyled', text: 'Zero backend servers keep latency low and privacy high.' },
        ],
      },
    },
    community_note: {
      text: 'Verified against the public FxEmbed v2 OpenAPI specification.',
      facets: [],
    },
    media: {},
  };
  return {
    code: 200,
    status,
    thread: [status],
    author: status.author,
  };
}

function fxV2EmojiFacetsAndPhotos(id = '2133879975937986971') {
  const visibleText =
    '#フォロワー1万以下の神コスプレイヤー発掘したい \n' +
    '猫又おかゆ/hololive\n\n' +
    '何故か筋肉投稿？で一気に人気にものになってしまった 初心者🔰一般人 学生レイヤーです👉🏻👈🏻\n' +
    ' #猫又おかゆ  #絵かゆ\n' +
    '  #アコスタ万博記念公園';
  const mediaShortUrl = 'https://t.co/h5fBCD5clN';
  const rawStr = `${visibleText} ${mediaShortUrl}`;
  const rawCps = Array.from(rawStr);
  const visibleCpLen = Array.from(visibleText).length;

  function cpRangeOf(token) {
    const tokenCps = Array.from(token);
    for (let i = 0; i <= rawCps.length - tokenCps.length; i++) {
      if (tokenCps.every((cp, j) => rawCps[i + j] === cp)) {
        return [i, i + tokenCps.length];
      }
    }
    throw new Error(`Token not found in fixture: ${token}`);
  }

  const mediaRange = cpRangeOf(mediaShortUrl);
  const photoIds = [
    '2132359166455144448',
    '2132359166476070912',
    '2132359166476136449',
    '2132359166480277504',
    '2132359166480257024',
    '2132359166476136448',
  ];
  const photos = photoIds.map((pid, idx) => ({
    type: 'photo',
    id: pid,
    url: `${THUMB_URL}?photo=${idx + 1}`,
    width: idx < 4 ? 1200 : 900,
    height: idx < 4 ? 800 : 1200,
  }));

  const author = {
    name: 'こはくラテ🍵💚ྀི｜Cosplayer',
    screen_name: 'cohaculatte_cos',
    avatar_url: AVATAR_URL,
  };

  const status = {
    id,
    url: `https://x.com/cohaculatte_cos/status/${id}`,
    text: visibleText,
    raw_text: {
      text: rawStr,
      display_text_range: [0, visibleCpLen],
      facets: [
        {
          type: 'hashtag',
          indices: cpRangeOf('#フォロワー1万以下の神コスプレイヤー発掘したい'),
          original: 'フォロワー1万以下の神コスプレイヤー発掘したい',
        },
        {
          type: 'hashtag',
          indices: cpRangeOf('#猫又おかゆ'),
          original: '猫又おかゆ',
        },
        {
          type: 'hashtag',
          indices: cpRangeOf('#絵かゆ'),
          original: '絵かゆ',
        },
        {
          type: 'hashtag',
          indices: cpRangeOf('#アコスタ万博記念公園'),
          original: 'アコスタ万博記念公園',
        },
        ...photoIds.map((pid, idx) => ({
          type: 'media',
          indices: mediaRange,
          id: pid,
          display: 'pic.x.com/h5fBCD5clN',
          original: mediaShortUrl,
          replacement: `https://x.com/cohaculatte_cos/status/${id}/photo/${idx + 1}`,
        })),
      ],
    },
    created_at: 'Fri Dec 18 11:00:06 +0000 2026',
    created_timestamp: 1797591606,
    likes: 682,
    reposts: 37,
    replies: 2,
    views: 7121,
    bookmarks: 128,
    author,
    media: {
      all: photos,
      photos,
    },
  };

  return {
    code: 200,
    status,
    thread: [status],
    author,
  };
}

module.exports = {
  AVATAR_URL,
  THUMB_URL,
  fxSingleVideo,
  fxLandscapeVideo,
  fxMultiVideo,
  fxGifPost,
  fxQuotedVideo,
  fxHlsOnly,
  fxPhotoGallery,
  fxTextOnly,
  vxVideoFallback,
  fxV2TextOnly,
  fxV2ThreadFromRoot,
  fxV2ThreadMultiVideo,
  fxV2ThreadWithTombstone,
  fxV2MixedMedia,
  fxV2PollAndArticle,
  fxV2EmojiFacetsAndPhotos,
};
