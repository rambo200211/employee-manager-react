import React from 'react';

import {
  BrowserRouter as Router,
  Routes,
  Route
} from 'react-router-dom';

import Header from './Component/Header';
import Footer from './Component/Footer';
import ListEmployeeComponent from './Component/ListEmployeeComponent';
import AddEmployeeComponent from './Component/AddEmployeeComponent';

const App: React.FC = () => {

  return (
    <div>

      <Header />

      <Router>
        <Routes>

          <Route
            path="/"
            element={<ListEmployeeComponent />}
          />

          <Route
            path="/add-employee"
            element={<AddEmployeeComponent />}
          />

          <Route
            path="/update-employee/:id"
            element={<AddEmployeeComponent />}
          />

        </Routes>
      </Router>

      <Footer />

    </div>
  );
};

export default App;