import { Resource, User } from '../types';

export const MOCK_USER: User = {
  id: '1',
  firstName: 'John',
  lastName: 'Doe',
  email: 'john.doe@example.com',
  profilePicture: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=300',
  cardNumber: 'SG1234567',
  country: 'United States',
  phoneNumber: '+1 555-123-4567'
};

export const GALLERY_IMAGES = [
  {
    id: '1',
    url: 'https://images.pexels.com/photos/2173508/pexels-photo-2173508.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    alt: 'Stedman Graham presenting at a leadership conference',
    title: 'Identity Leadership Conference 2024'
  },
  {
    id: '2',
    url: 'https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    alt: 'Group discussion during workshop',
    title: 'Identity Workshop'
  },
  {
    id: '3',
    url: 'https://images.pexels.com/photos/3184325/pexels-photo-3184325.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    alt: 'Team building exercise',
    title: 'Leadership Team Building'
  },
  {
    id: '4',
    url: 'https://images.pexels.com/photos/7647920/pexels-photo-7647920.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    alt: 'Virtual conference session',
    title: 'Online Leadership Summit'
  },
  {
    id: '5',
    url: 'https://images.pexels.com/photos/716276/pexels-photo-716276.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    alt: 'Personal growth and development books',
    title: 'Identity Leadership Resources'
  }
];

export const FEATURED_RESOURCES: Resource[] = [
  {
    id: '1',
    title: 'Identity Leadership Workshop',
    description: 'Learn how to build your identity foundation with this exclusive workshop.',
    imageUrl: 'https://images.pexels.com/photos/3184339/pexels-photo-3184339.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    type: 'workshop',
    url: '/resources/identity-leadership-workshop',
    date: '2024-05-15'
  },
  {
    id: '2',
    title: 'Purpose, Passion, and Performance',
    description: 'Watch Stedman Graham discuss the three pillars of identity leadership.',
    imageUrl: 'https://images.pexels.com/photos/6476260/pexels-photo-6476260.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    type: 'video',
    url: '/resources/purpose-passion-performance',
    date: '2024-04-28'
  },
  {
    id: '3',
    title: 'The 9 Step Plan for Success',
    description: 'Download this eBook to learn the 9-step process for creating your own life vision.',
    imageUrl: 'https://images.pexels.com/photos/6408282/pexels-photo-6408282.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    type: 'ebook',
    url: '/resources/9-step-plan',
    date: '2024-03-10'
  },
  {
    id: '4',
    title: 'Finding Your Unique Identity',
    description: 'An in-depth article on discovering your authentic self in a world of distractions.',
    imageUrl: 'https://images.pexels.com/photos/3760810/pexels-photo-3760810.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
    type: 'article',
    url: '/resources/finding-your-unique-identity',
    date: '2024-02-22'
  }
];

export const UPCOMING_EVENTS = [
  {
    id: '1',
    title: 'Identity Leadership Masterclass',
    date: 'June 15-16, 2024',
    location: 'Chicago, IL',
    description: 'A two-day intensive masterclass with Stedman Graham.',
    imageUrl: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    id: '2',
    title: 'Virtual Identity Workshop',
    date: 'July 8, 2024',
    location: 'Online',
    description: 'Join us online for a transformative identity workshop.',
    imageUrl: 'https://images.pexels.com/photos/5240511/pexels-photo-5240511.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  },
  {
    id: '3',
    title: 'Leadership Summit 2024',
    date: 'August 22-24, 2024',
    location: 'New York, NY',
    description: 'The annual leadership summit featuring Stedman Graham and other thought leaders.',
    imageUrl: 'https://images.pexels.com/photos/2774556/pexels-photo-2774556.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
  }
];