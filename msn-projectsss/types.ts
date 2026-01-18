
// Add React import to fix "Cannot find namespace 'React'" for ReactNode
import React from 'react';

export interface ServiceCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  tags?: string[];
}

export interface SEOMeta {
  title: string;
  description: string;
}
