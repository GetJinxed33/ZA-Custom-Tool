import React, { useState, useEffect } from 'react'
import CharacterCustomizer from './character/CharacterCustomizer'

export default function App(){
  return (
    <div className='min-h-screen bg-gray-100 p-6'>
      <header className='max-w-6xl mx-auto mb-6'>
        <h1 className='text-3xl font-bold'>Z-A Custom Tool</h1>
        <p className='text-sm text-gray-600'>Build and share your Pokémon Legends: Z-A character looks.</p>
      </header>
      <main className='max-w-6xl mx-auto'>
        <CharacterCustomizer />
      </main>
      <footer className='max-w-6xl mx-auto mt-8 text-xs text-gray-500'>
        Z-A Custom Tool is a fan-made project. Pokémon and related assets are © Nintendo, Game Freak, The Pokémon Company.
      </footer>
    </div>
  )
}
