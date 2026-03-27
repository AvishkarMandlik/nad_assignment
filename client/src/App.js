import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import MembersPage from './pages/MembersPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MembersPage />} />
      </Routes>
    </Router>
  );
}

export default App;