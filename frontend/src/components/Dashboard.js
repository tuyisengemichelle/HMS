import React from 'react';
import { Users, UserRound, Calendar } from 'lucide-react';

const Dashboard = ({ onNavigate }) => {
  const cards = [
    {
      title: 'Patients',
      description: 'Register, update & track patient records',
      icon: <Users size={64} className="text-teal-500" />,
      borderColor: 'border-teal-500',
      action: () => onNavigate('patients'),
    },
    {
      title: 'Doctors',
      description: 'Manage doctor profiles & specialisations',
      icon: <UserRound size={64} className="text-blue-500" />,
      borderColor: 'border-blue-500',
      action: () => onNavigate('doctors'),
    },
    {
      title: 'Appointments',
      description: 'Book & manage patient-doctor appointments',
      icon: <Calendar size={64} className="text-purple-500" />,
      borderColor: 'border-purple-500',
      action: () => onNavigate('appointments'),
    },
  ];

  return (
    <div className="min-h-screen bg-[#0f172a] text-slate-100 flex flex-col items-center justify-center p-6 font-sans">
      <div className="max-w-6xl w-full">
        <header className="mb-16 text-left">
          <h1 className="text-7xl font-bold mb-4 tracking-tight">
            Hospital Management System
          </h1>
          <p className="text-2xl text-slate-400 max-w-4xl leading-relaxed">
            Welcome to MediCare Tech. Our Hospital Management System (HMS) is designed to streamline clinic operations across Rwanda, providing efficient tools for patient records, doctor management, and appointment scheduling.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cards.map((card, index) => (
            <div
              key={index}
              onClick={card.action}
              className={`bg-slate-800/40 border-t-8 ${card.borderColor} rounded-sm p-10 flex flex-col items-center text-center cursor-pointer transition-all duration-300 hover:bg-slate-800/60 hover:scale-105 group shadow-2xl`}
            >
              <div className="mb-8 transform transition-transform duration-300 group-hover:scale-110">
                {card.icon}
              </div>
              <h2 className="text-3xl font-bold mb-4">{card.title}</h2>
              <p className="text-slate-400 text-lg leading-snug">
                {card.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
