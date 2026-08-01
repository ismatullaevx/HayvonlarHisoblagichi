import React from 'react';

interface HeaderProps {
  title: string;
  subtitle: string;
}

export const Header: React.FC<HeaderProps> = ({ title, subtitle }) => {
  return (
    <header className="app-header">
      <h1>{title}</h1>
      <p className="app-subtitle">{subtitle}</p>
    </header>
  );
};
