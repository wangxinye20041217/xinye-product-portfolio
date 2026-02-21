// Fix: Added React import to resolve namespace error for React.ReactNode
import React from 'react';

export interface Article {
  id: string;
  title: string;
  category: string;
  date: string;
  description: string;
  imageUrl: string;
}

export interface Video {
  id: string;
  title: string;
  views: string;
  likes: string;
  duration: string;
  imageUrl: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
}