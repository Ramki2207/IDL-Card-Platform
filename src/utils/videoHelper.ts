// Video helper utilities for the Identity Leadership course

export interface VideoMetadata {
  id: string;
  title: string;
  description: string;
  duration: string;
  filename: string;
  stepId: number;
  vimeoId?: string;
  vimeoHash?: string;
}

export const courseVideos: VideoMetadata[] = [
  {
    id: 'v1-1',
    title: 'What is Success? The Foundation of Self-Love',
    description: 'Stedman Graham explains how loving yourself becomes the catalyst for personal growth and leadership development.',
    duration: '2 min',
    filename: 'stedman-identity-foundation.mp4',
    stepId: 1,
    vimeoId: '924822699',
    vimeoHash: 'ce61b3a552'
  },
  {
    id: 'v2-1',
    title: 'Setting a Vision and Course for Your Life',
    description: 'Mr. Graham shares how to set a vision and course for your life, providing direction and purpose for your journey.',
    duration: '1 min',
    filename: 'stedman-vision-creation.mp4',
    stepId: 2,
    vimeoId: '924445303',
    vimeoHash: '03184cc0f0'
  },
  {
    id: 'v3-1',
    title: 'Goals and How to Set Proper Goals',
    description: 'Mr. Graham explains goals and how to set proper goals that will propel you forward.',
    duration: '1 min',
    filename: 'stedman-strategic-planning.mp4',
    stepId: 3,
    vimeoId: '924460344',
    vimeoHash: '0861868b3e'
  },
  {
    id: 'v4-1',
    title: 'Rules of the Road',
    description: 'Mr. Graham talks about the Rules of the Road and how they serve as guiding principles for life decisions.',
    duration: '55 sec',
    filename: 'stedman-personal-code.mp4',
    stepId: 4
  },
  {
    id: 'v5-1',
    title: 'Overcoming Fear and Taking Risks',
    description: 'Stedman Graham explains how to overcome fear of the unknown and take well-calculated risks for great progress.',
    duration: '1 min',
    filename: 'stedman-breakthrough.mp4',
    stepId: 5
  },
  {
    id: 'v6-1',
    title: 'Piloting the Seasons of Change',
    description: 'Stedman Graham explains how to navigate change as a natural part of the Nine Step Success Process and make it work for you.',
    duration: '1 min',
    filename: 'stedman-life-transitions.mp4',
    stepId: 6
  },
  {
    id: 'v7-1',
    title: 'Building Your Dream Team',
    description: 'Mr. Graham shares what it takes to build a dream team of supportive relationships.',
    duration: '45 sec',
    filename: 'stedman-mentorship.mp4',
    stepId: 7
  },
  {
    id: 'v8-1',
    title: 'Win by a Decision',
    description: 'Mr. Graham introduces Step Eight – Win by a Decision and explains how good decisions shape who you become.',
    duration: '50 sec',
    filename: 'stedman-decision-making.mp4',
    stepId: 8
  },
  {
    id: 'v9-1',
    title: 'Building Lifelong Commitment to Your Vision',
    description: 'Mr. Graham teaches how to build lifelong commitment to your vision and pursue excellence.',
    duration: '1 min',
    filename: 'stedman-commitment.mp4',
    stepId: 9
  }
];

export const getVideoUrl = (filename: string): string => {
  return `/videos/${filename}`;
};

export const checkVideoExists = async (filename: string): Promise<boolean> => {
  try {
    const response = await fetch(getVideoUrl(filename), { method: 'HEAD' });
    return response.ok;
  } catch {
    return false;
  }
};