import React from 'react';
import './App.css';
import Header from './components/Header';
import RecipeSection from './components/RecipeSection';
import Footer from './components/Footer';

function App() {
  return (
    <div className="App">
      <Header />
      <RecipeSection />
      <Footer />
    </div>
  );
}

export default App;
