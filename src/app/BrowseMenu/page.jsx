'use client';
import React from 'react'
import { Provider } from 'react-redux';
import { store } from '@/store/store';
import FilterPage from '../(components)/FilterPage';

function page() {
  return (
    <div>
      <FilterPage />
    </div>
  )
}

export default page