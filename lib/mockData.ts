interface ClassSchedule {
  date: string;
  time: string;
  instructor: string;
  room: string;
  capacity: number;
  classType: string;
}

interface MemberProfile {
  id: string;
  name: string;
  contactInfo: string;
  photoUrl: string;
  packageDetails: string;
  classesRemaining: number;
  paymentHistory: Array<{
    date: string;
    amount: number;
  }>;
}

interface Booking {
  memberId: string;
  classId: string;
  status: 'booked' | 'waitlisted' | 'checked-in';
}

interface Package {
  packageId: string;
  name: string;
  duration: number; // in days
  price: number;
}

export const classSchedules: ClassSchedule[] = [
  { date: '2023-12-01', time: '10:00 AM', instructor: 'Jane Smith', room: 'Studio A', capacity: 20, classType: 'Yoga' },
  { date: '2023-12-01', time: '11:30 AM', instructor: 'John Doe', room: 'Studio B', capacity: 15, classType: 'Pilates' },
];

export const members: MemberProfile[] = [
  {
    id: '1',
    name: 'Alice Johnson',
    contactInfo: 'alice@example.com',
    photoUrl: '/images/alice.jpg',
    packageDetails: 'Premium Monthly',
    classesRemaining: 8,
    paymentHistory: [
      { date: '2023-11-15', amount: 120 },
      { date: '2023-10-15', amount: 120 },
    ],
  },
];

export const bookings: Booking[] = [
  { memberId: '1', classId: '1', status: 'booked' },
  { memberId: '1', classId: '2', status: 'checked-in' },
];

export const packages: Package[] = [
  { packageId: '1', name: 'Basic Monthly', duration: 30, price: 60 },
  { packageId: '2', name: 'Premium Monthly', duration: 30, price: 120 },
];
