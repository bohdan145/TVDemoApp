import remoteConfig from '@react-native-firebase/remote-config';
import { HomeContent } from '../../types';

// Mock data for home content
const MOCK_HOME_CONTENT: HomeContent = {
  sections: [
    {
      id: 'section-popular',
      title: 'Popular Now',
      type: 'default',
      items: [
        {
          id: 'video-1',
          title: 'Obsessed With My Billionaire Boss (85 episodes)',
          description:
            "When innocent Mia joins Reynolds Enterprises as a personal assistant, she never expected to work for the ruthless CEO Adrian Reynolds. Known for his cold heart and zero tolerance for mistakes, Adrian makes Mia's life miserable. But when a late-night emergency at the office forces them to work together, secrets are revealed, and Mia discovers her boss's hidden vulnerable side. Can she break through his walls and heal his broken heart?",
          thumbnailUrl: 'https://picsum.photos/id/37/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/16_.m3u8",
          duration: 180,
        },
        {
          id: 'video-2',
          title: "The CEO's Secret Love Child (92 episodes)",
          description:
            "Emma thought she left her past behind when she fled New York five years ago after a passionate weekend with billionaire Alexander Stone. Now a single mother to a daughter she's kept hidden, Emma returns to the city for a job interview—only to discover the CEO is Alexander himself. When he finds out about the child, he demands marriage and shared custody. Will Emma agree to his terms, or will she fight to protect her freedom?",
          thumbnailUrl: 'https://picsum.photos/id/38/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/17_.m3u8",
          duration: 195,
        },
        {
          id: 'video-3',
          title: 'Married to the Enemy (78 episodes)',
          description:
            "Sofia Castillo's world shatters when her father arranges her marriage to Rafael Mendez, the ruthless CEO of the corporation that destroyed her family's business. Determined to seek revenge from within, Sofia becomes the perfect wife while secretly plotting her husband's downfall. But when Rafael surprises her with genuine kindness and passion, Sofia's heart begins to waver. Can she go through with her plan, or will love conquer all?",
          thumbnailUrl: 'https://picsum.photos/id/39/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/37_.m3u8",
          duration: 210,
        },
        {
          id: 'video-4',
          title: "The Nanny's Secret (103 episodes)",
          description:
            "Desperate for money to save her grandmother's home, Chloe accepts a position as nanny for the widowed billionaire Dominic Sterling's two difficult children. The kids are hostile, and Dominic is even colder. But Chloe's warmth gradually melts their hearts—including Dominic's. Just as their romance blossoms, Chloe's past catches up with her, threatening to destroy everything she's built. Will Dominic stand by her side?",
          thumbnailUrl: 'https://picsum.photos/id/40/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/18_.m3u8",
          duration: 185,
        },
        {
          id: 'video-5',
          title: 'Falling for the Fake Fiancé (88 episodes)',
          description:
            "When aspiring actress Lily needs a fake fiancé to land her dream role, she turns to her best friend's brother—billionaire playboy Marcus Thornton. Marcus agrees on one condition: she must accompany him to his sister's wedding as his 'fiancée' to get his family off his back. The charade feels all too real when old feelings resurface, and their staged kisses become impossible to resist. Is it all just acting, or have they found true love?",
          thumbnailUrl: 'https://picsum.photos/id/41/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/30_.m3u8",
          duration: 200,
        },
        {
          id: 'video-6',
          title: "The Bodyguard's Forbidden Touch (95 episodes)",
          description:
            "Former military sniper Jack Collins never breaks his rules—especially the one about never getting involved with a client. But when he's hired to protect supermodel Natalia Vega from a stalker, his professional boundaries are tested. Natalia is spoiled, difficult, and infuriatingly attractive. As danger closes in, Jack and Natalia find comfort in each other's arms. Can Jack keep her safe without losing his heart?",
          thumbnailUrl: 'https://picsum.photos/id/42/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/30_.m3u8",
          duration: 200,
        },
        {
          id: 'video-7',
          title: "The Mafia's Captive Heart (112 episodes)",
          description:
            "Restaurant owner Isabella Romano's life changes forever when she witnesses a mob hit and is taken into protective custody by Dante Rossi—the brooding capo of the rival Russo crime family. As enemies close in, Isabella and Dante must work together to survive their treacherous world. Despite their families' bloody history, an undeniable passion ignites between them. In a world where trust means death, can their love survive?",
          thumbnailUrl: 'https://picsum.photos/id/43/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/30_.m3u8",
          duration: 200,
        },
        {
          id: 'video-8',
          title: 'Redeeming the Ruthless Tycoon (76 episodes)',
          description:
            "Known as the 'Wolf of Wall Street,' venture capitalist Christian Wolfe destroys companies for profit. But when he meets social worker Sarah Mitchell at a charity gala, something shifts. Sarah challenges everything Christian believes about success and happiness. When a business deal threatens the community center Sarah runs, Christian must choose between his ruthless reputation and the woman who's captured his heart. Can a wolf truly change his nature?",
          thumbnailUrl: 'https://picsum.photos/id/44/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/30_.m3u8",
          duration: 200,
        },
        {
          id: 'video-9',
          title: "The Surrogate's Dilemma (98 episodes)",
          description:
            "Medical student Harper Reed agrees to be a surrogate for billionaire couple Ethan and Victoria Crawford to pay off her student loans. But when Victoria dies tragically during pregnancy, Ethan demands Harper honor the contract and carry the child to term. As they navigate grief and prepare for parenthood together, Ethan and Harper grow closer than either intended. With the baby's arrival approaching, Harper faces an impossible choice: leave the child she's grown to love, or fight for the family she never expected?",
          thumbnailUrl: 'https://picsum.photos/id/45/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/30_.m3u8",
          duration: 200,
        },
        {
          id: 'video-10',
          title: "The Rock Star's Secret Bride (84 episodes)",
          description:
            "Wild child rocker Jax Rivera never expected to wake up married in Las Vegas to buttoned-up attorney Grace Chen. Determined to annul the mistake, they both return to their separate lives—until Grace discovers she's still legally married to the world's most famous bad boy. When Jax's label demands he clean up his image or lose his contract, he offers Grace a deal: stay married for one year as his 'good girl' publicity stunt, and he'll make her a partner at her firm. But as the lines between fake and real blur, can they walk away when the year is up?",
          thumbnailUrl: 'https://picsum.photos/id/46/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/30_.m3u8",
          duration: 200,
        },
      ],
      order: 2,
    },
    {
      id: 'section-drama',
      title: 'Drama Series',
      type: 'default',
      items: [
        {
          id: 'video-6',
          title: 'Scandalous Affairs of Manhattan (127 episodes)',
          description:
            "In the glittering world of Manhattan's elite, interior designer Victoria Sterling accidentally walks in on her sister's husband—with another woman. Blackmailed into silence, Victoria is thrust into a web of deceit that spans the city's most powerful families. When she crosses paths with the mysterious journalist James Crawford, who's investigating the same scandal, they team up to uncover the truth. But in a city built on secrets, exposing the truth could destroy them both.",
          thumbnailUrl: 'https://picsum.photos/id/47/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/16_.m3u8",
          duration: 240,
        },
        {
          id: 'video-7',
          title: 'The Duplicitous Duchess (93 episodes)',
          description:
            "When American actress Elena Blake is cast as a duchess in a period drama, she never expected to meet the real Duke of Pembroke, Sebastian Montague. Sparks fly instantly, but Sebastian harbors a dark secret: he's bankrupt and must marry wealthy heiress Lady Catherine to save his family estate. Torn between duty and desire, Sebastian and Elena embark on a forbidden affair. But when the press discovers their scandalous romance, Sebastian must choose between his heritage and his heart.",
          thumbnailUrl: 'https://picsum.photos/id/48/800',
          videoUrl:
            "https://dj0vkl2i4vsbo.cloudfront.net/convert/I'm%20Obsessed%20With%20My%20Boss%20Part%20I/en/2024-05-23%2012:01:51/17_.m3u8",
          duration: 225,
        },
      ],
      order: 3,
    },
    {
      id: 'section-coming-soon',
      title: 'Coming Soon',
      type: 'coming_soon',
      items: [
        {
          id: 'coming-soon-2',
          title: 'The Last Goodbye (Final Season - 24 episodes)',
          description:
            "After five seasons of love, loss, and redemption, the beloved series reaches its emotional finale. Emma and Alexander's marriage faces its ultimate test when a figure from Alexander's past returns with a secret that could tear their family apart forever. As old enemies resurface and betrayals are revealed, every character must confront their demons. Who will get their happily ever after, and who will be left saying their final goodbye? An unmissable conclusion to the saga that captured millions of hearts.",
          thumbnailUrl: 'https://picsum.photos/id/49/800',
          videoUrl: '',
          duration: 0,
          comingSoon: true,
          releaseDate: 'March 2025',
        },
        {
          id: 'coming-soon-3',
          title: 'Midnight Dreams (New Series - 65 episodes)',
          description:
            "She dreams of a future she can't have. He's trapped in a past he can't escape. When nurse Hannah James begins experiencing vivid dreams of a mysterious stranger, she dismisses them as harmless fantasies—until the man from her dreams walks into her hospital. Dr. Adrian Cross has been searching for the woman who appears in his visions every night, convinced she holds the key to unlocking his repressed memories. As Hannah and Adrian work together to uncover the truth, they discover a connection spanning centuries and a love that defies death itself. Some dreams are destined to come true.",
          thumbnailUrl: 'https://picsum.photos/id/50/800',
          videoUrl: '',
          duration: 0,
          comingSoon: true,
          releaseDate: 'April 2025',
        },
      ],
      order: 4,
    },
  ],
};

// Fetch home content from Remote Config and save to store
export async function fetchHomeContent() {
  try {
    // Set defaults with mock data as fallback
    await remoteConfig().setDefaults({
      home_content_json: JSON.stringify(MOCK_HOME_CONTENT),
    });

    // Fetch with a timeout (for development, use shorter cache duration)
    // 240 seconds = 4 minutes cache duration
    await remoteConfig().fetch(0);
    await remoteConfig().activate();

    // Get the remote config value
    const remoteValue = remoteConfig().getValue('home_content_json');
    const jsonString = remoteValue.asString();

    if (jsonString) {
      const parsed = JSON.parse(jsonString) as HomeContent;
      return parsed;
    }

    return MOCK_HOME_CONTENT;
  } catch (error) {
    console.warn('Failed to fetch from Remote Config, using mock data:', error);
    return MOCK_HOME_CONTENT;
  }
}

// Get mock content synchronously (for initial render)
export function getMockHomeContent(): HomeContent {
  return MOCK_HOME_CONTENT;
}

// Check if Firebase is available
export async function isFirebaseAvailable(): Promise<boolean> {
  try {
    await remoteConfig().fetch(10);
    return true;
  } catch {
    return false;
  }
}
