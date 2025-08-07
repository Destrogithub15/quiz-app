import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CreateQuiz from './pages/CreateQuiz';
import TakeQuiz from './pages/TakeQuiz';
import './App.css';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/create" element={<CreateQuiz />} />

        <Route path="/take" element={<TakeQuiz />} />
      </Routes>
    </Router>

  );
}

export default App;
