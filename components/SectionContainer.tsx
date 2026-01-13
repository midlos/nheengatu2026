import React from 'react';

interface SectionContainerProps {
  children: React.ReactNode;
  id: string;
}

const SectionContainer: React.FC<SectionContainerProps> = ({ children, id }) => {
  return (
    <section id={id} className="max-w-4xl mx-auto animate-fadeIn">
       <div className="bg-white rounded-2xl shadow-xl p-4 md:p-8 mb-8">
        {children}
       </div>
    </section>
  );
};

export default SectionContainer;