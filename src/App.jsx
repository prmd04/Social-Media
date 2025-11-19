import React from 'react';
import './App.css';
import Header from './components/Header';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Home from './components/Home';
import Detail from './components/Detail'; 
import UserInfo from './components/UserInfo'; // Imports the component for the user profile page

const App = () => {
  return (
    <Router>
      <Header/>
      <main className="main-content">
        <Routes>
          {/* Home Page Route */}
          <Route path='/' element={<Home />}></Route>
          
          {/* Post Detail Route (Dynamic ID) */}
          <Route path='/item/:id' element={<Detail />}></Route> 
          
          {/* User Info Route (Dynamic User ID) */}
          <Route path='/user/:userId' element={<UserInfo />}></Route> 
        </Routes>
      </main>
    </Router>
  );
}

export default App;