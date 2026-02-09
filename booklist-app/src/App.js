import './App.css';
import BookList from './BookList';
import BookEdit from './BookEdit';
import { BrowserRouter, Route, Routes } from 'react-router-dom';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<BookList />} />
        <Route path="/books/:id" element={<BookEdit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
