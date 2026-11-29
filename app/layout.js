import './globals.css';
import OpeningExperience from '../components/OpeningExperience';
import TechnologyBackground from '../components/TechnologyBackground';

export const metadata = {
  title: 'Mayank Manral — Portfolio',
  description: 'AI/ML, Data Science and Software Development portfolio.',
};

export default function RootLayout({ children }) {
  return <html lang="en"><body><TechnologyBackground/><OpeningExperience>{children}</OpeningExperience></body></html>;
}
