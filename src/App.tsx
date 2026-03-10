import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import AnimalList from './components/AnimalList';
import AnimalDetail from './components/AnimalDetail';

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-bg">
        <Header />
        <main>
          <Routes>
            <Route path="/" element={<AnimalList />} />
            <Route path="/animal/:euCode" element={<AnimalDetail />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
