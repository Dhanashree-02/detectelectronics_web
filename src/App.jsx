import React from 'react';
import { motion } from 'framer-motion';
import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import AppRoutes from './routes';

function App() {
  return (
    <div className="app-container">
      <Header />
      <motion.main
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
      >
        <AppRoutes />
      </motion.main>
      <Footer />
    </div>
  );
}

export default App;
