
import React from 'react';
import Card from '../components/Card';
import { motion } from 'framer-motion';

const featureList = [
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.898 20.622L16.125 18l-.773 2.622a.375.375 0 00.728.375l.773-2.622z" /></svg>,
    title: 'AI-Based Filtering',
    description: 'Our intelligent system uses machine learning to identify and block new and emerging threats, keeping protection up-to-date automatically.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3" /></svg>,
    title: 'App Monitoring',
    description: 'Keep track of installed applications. StoreGuard can identify and block access to known betting and inappropriate apps.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 005.636 5.636m12.728 12.728A9 9 0 015.636 5.636m12.728 12.728L5.636 5.636" /></svg>,
    title: 'Betting Site Blocking',
    description: 'A dedicated module specifically targets and blocks thousands of online gambling and betting websites.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.375 1.432l-1.232.821a3 3 0 01-3.586 0l-1.232-.821A3 3 0 012.25 18.257V17.25m6.75 0a3 3 0 00-3-3H6.75a3 3 0 00-3 3m6.75 0v1.007a3 3 0 01-.375 1.432l-1.232.821a3 3 0 01-3.586 0l-1.232-.821A3 3 0 012.25 18.257V17.25m14.25-3.375a3 3 0 00-3-3h-1.5a3 3 0 00-3 3m6.75 0v1.007a3 3 0 01-.375 1.432l-1.232.821a3 3 0 01-3.586 0l-1.232-.821A3 3 0 0111.25 18.257V17.25" /></svg>,
    title: 'Nudity & Adult Content Filter',
    description: 'Protects users from exposure to adult websites and content by filtering explicit search results and URLs.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M7.5 14.25v2.25m3-4.5v4.5m3-6.75v6.75m3-9v9M6 20.25h12A2.25 2.25 0 0020.25 18V6A2.25 2.25 0 0018 3.75H6A2.25 2.25 0 003.75 6v12A2.25 2.25 0 006 20.25z" /></svg>,
    title: 'Parental Dashboard',
    description: 'An intuitive dashboard that provides at-a-glance analytics, recent activity logs, and settings management from any device.'
  },
  {
    icon: <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-white"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>,
    title: 'Study Time Control',
    description: 'Set custom timers to block distracting apps and websites during study hours, helping your child focus on what matters.'
  },
];

const FeaturesPage: React.FC = () => {
  return (
    <div className="py-12">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-extrabold text-gray-900">Platform Features</h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg text-gray-600">
          Discover the powerful tools StoreGuard offers to create a secure digital environment.
        </p>
      </div>
      <motion.div 
        className="grid gap-8 md:grid-cols-2 lg:grid-cols-3"
        initial="hidden"
        animate="visible"
        variants={{
            visible: { transition: { staggerChildren: 0.1 } }
        }}
      >
        {featureList.map((feature, index) => (
          <motion.div
            key={index}
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 }
            }}
          >
            <Card className="h-full">
              <div className="p-6">
                <div className="flex items-center justify-center h-16 w-16 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600">
                  {feature.icon}
                </div>
                <h3 className="mt-6 text-xl font-bold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-base text-gray-600">{feature.description}</p>
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default FeaturesPage;
