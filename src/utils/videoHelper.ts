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
    title: 'Your Athletic Identity vs. Personal Identity',
    description: 'Stedman Graham explains the critical difference between your worth as a person and your performance as an athlete.',
    duration: '45 sec',
    filename: 'stedman-athletic-identity.mp4',
    stepId: 1
  },
  {
    id: 'v2-1',
    title: 'Visioning for Athletic Success',
    description: 'Stedman Graham shares the power of creating compelling visions that integrate athletic achievement with life purpose.',
    duration: '1 min',
    filename: 'stedman-athletic-vision.mp4',
    stepId: 2
  },
  {
    id: 'v3-1',
    title: 'Goal Setting for Peak Performance',
    description: 'Stedman Graham reveals the essentials of setting and achieving both short-term and long-term athletic goals.',
    duration: '50 sec',
    filename: 'stedman-goal-setting.mp4',
    stepId: 3
  },
  {
    id: 'v4-1',
    title: 'The Athlete\'s Code: Non-Negotiable Standards',
    description: 'Stedman Graham discusses developing personal standards that maintain your integrity in all situations.',
    duration: '55 sec',
    filename: 'stedman-athlete-code.mp4',
    stepId: 4
  },
  {
    id: 'v5-1',
    title: 'The Psychology of Peak Performance',
    description: 'Stedman Graham explores the mental aspects of achieving your absolute best in competition.',
    duration: '1 min',
    filename: 'stedman-peak-performance.mp4',
    stepId: 5
  },
  {
    id: 'v6-1',
    title: 'The Athletic Career Lifecycle',
    description: 'Stedman Graham guides you through the different phases of an athletic career and how to navigate each one.',
    duration: '1 min',
    filename: 'stedman-career-lifecycle.mp4',
    stepId: 6
  },
  {
    id: 'v7-1',
    title: 'The Power of Athletic Mentorship',
    description: 'Stedman Graham explains how to find and work with mentors who can accelerate your development.',
    duration: '45 sec',
    filename: 'stedman-mentorship.mp4',
    stepId: 7
  },
  {
    id: 'v8-1',
    title: 'Identity-Based Decision Making',
    description: 'Stedman Graham teaches how to make decisions based on who you are, not just what you want.',
    duration: '50 sec',
    filename: 'stedman-decision-making.mp4',
    stepId: 8
  },
  {
    id: 'v9-1',
    title: 'The Championship Mindset: Sustained Excellence',
    description: 'Stedman Graham shares the mental approach needed for long-term success in athletics and life.',
    duration: '1 min',
    filename: 'stedman-championship-mindset.mp4',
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