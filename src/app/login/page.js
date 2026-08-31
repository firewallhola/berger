'use client';

import { useEffect, useState } from 'react';

import Footer from '@/components/Footer';
import Header from '@/components/Header';
import PasswordPage from '@/components/PasswordPage'
import Image from '@/components/Image'
export default function BoeingPage() {
  
  return (
    <div>
    <Header/>
    <PasswordPage/>
    <Image/>
      <Footer />
    </div>
  );
}