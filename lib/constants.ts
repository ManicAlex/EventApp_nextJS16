export type EventItem = {
  title: string;
  image: string;
  slug: string;
  location: string;
  date: string;
  time: string;
  description: string;
}


export const events: EventItem[] = [
  {
    title: "React Conf 2024",
    image: "/images/event1.png",
    slug: "react-conf-2024",
    location: "Las Vegas, NV",
    date: "2024-10-15",
    time: "9:00 AM - 5:00 PM",
    description: "The premier conference for React developers, featuring talks on the latest in React ecosystem."
  },
  {
    title: "Hackathon Global 2024",
    image: "/images/event2.png",
    slug: "hackathon-global-2024",
    location: "New York, NY",
    date: "2024-11-20",
    time: "10:00 AM - 10:00 PM",
    description: "A 24-hour hackathon where developers build innovative solutions to real-world problems."
  },
  {
    title: "Tech Meetup: AI & ML",
    image: "/images/event3.png",
    slug: "tech-meetup-ai-ml",
    location: "San Francisco, CA",
    date: "2024-09-25",
    time: "6:00 PM - 9:00 PM",
    description: "Networking event focused on artificial intelligence and machine learning advancements."
  },
  {
    title: "JavaScript World Summit",
    image: "/images/event4.png",
    slug: "javascript-world-summit",
    location: "Austin, TX",
    date: "2024-12-05",
    time: "8:00 AM - 6:00 PM",
    description: "Explore the future of JavaScript with expert speakers and hands-on workshops."
  },
  {
    title: "DevOps Days 2024",
    image: "/images/event5.png",
    slug: "devops-days-2024",
    location: "Seattle, WA",
    date: "2024-10-30",
    time: "9:00 AM - 5:00 PM",
    description: "Conference dedicated to DevOps practices, tools, and culture."
  },
  {
    title: "Web3 Developer Conference",
    image: "/images/event6.png",
    slug: "web3-developer-conference",
    location: "Miami, FL",
    date: "2024-11-10",
    time: "10:00 AM - 7:00 PM",
    description: "Dive into blockchain and Web3 technologies with leading experts."
  }
];
