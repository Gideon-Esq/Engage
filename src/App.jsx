import { useState, useEffect } from 'react';
import LoginView from './components/LoginView';
import SignUpView from './components/SignUpView';
import DashboardView from './components/DashboardView';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [currentPage, setCurrentPage] = useState('login');
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUser(user);
        setCurrentPage('dashboard');
      } else {
        setUser(null);
        setCurrentPage('login');
      }
    });

    return () => unsubscribe();
  }, []);

  const renderPage = () => {
    if (currentPage === 'login') {
      return <LoginView setCurrentPage={setCurrentPage} />;
    } else if (currentPage === 'signup') {
      return <SignUpView setCurrentPage={setCurrentPage} />;
    } else if (currentPage === 'dashboard') {
      return <DashboardView user={user} />;
    }
  };

  return (
    <div className="App">
      {renderPage()}
      <ToastContainer />
    </div>
  );
}

export default App;
