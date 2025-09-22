// Video helper utilities for the Identity Leadership course

export interface VideoMetadata {
  id: string;
  title: string;
  description: string;
  duration: string;
  filename: string;
  stepId: number;
}

export const courseVideos: VideoMetadata[] = [
  {
    id: 'v1-1',
    title: 'What is Success? The Foundation of Self-Love',
    description: 'Stedman Graham explains how loving yourself becomes the catalyst for personal growth and leadership development.',
    duration: '2 min',
    filename: 'stedman-identity-foundation.mp4',
    stepId: 1
  },
  {
    id: 'v2-1',
    title: 'Setting a Vision and Course for Your Life',
    description: 'Mr. Graham shares how to set a vision and course for your life, providing direction and purpose for your journey.',
    duration: '1 min',
    filename: 'stedman-vision-creation.mp4',
    stepId: 2
  },
  {
    id: 'v3-1',
    title: 'Strategic Planning for Success',
    description: 'Stedman Graham reveals the essentials of creating a strategic plan to achieve your vision.',
    duration: '50 sec',
    filename: 'stedman-strategic-planning.mp4',
    stepId: 3
  },
  {
    id: 'v4-1',
    title: 'Your Personal Code: Non-Negotiable Standards',
    description: 'Stedman Graham discusses developing personal standards that guide your decisions and maintain your integrity.',
    duration: '55 sec',
    filename: 'stedman-personal-code.mp4',
    stepId: 4
  },
  {
    id: 'v5-1',
    title: 'Breaking Through Your Limits',
    description: 'Stedman Graham explores how to break through the mental barriers that limit your potential.',
    duration: '1 min',
    filename: 'stedman-breakthrough.mp4',
    stepId: 5
  },
  {
    id: 'v6-1',
    title: 'Mastering Life Transitions',
    description: 'Stedman Graham guides you through how to navigate and thrive through life\'s transitions.',
    duration: '1 min',
    filename: 'stedman-life-transitions.mp4',
    stepId: 6
  },
  {
    id: 'v7-1',
    title: 'The Power of Mentorship',
    description: 'Stedman Graham explains how to find and work with mentors who can accelerate your success.',
    duration: '45 sec',
    filename: 'stedman-mentorship.mp4',
    stepId: 7
  },
  {
    id: 'v8-1',
    title: 'Identity-Based Decision Making',
    description: 'Stedman Graham teaches how to make decisions based on your authentic identity and values.',
    duration: '50 sec',
    filename: 'stedman-decision-making.mp4',
    stepId: 8
  },
  {
    id: 'v9-1',
    title: 'The Commitment to Excellence',
    description: 'Stedman Graham shares the mindset needed for long-term success and fulfillment.',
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