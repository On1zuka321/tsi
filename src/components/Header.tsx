import { Link } from 'react-router-dom';

const Header: React.FC = () => {
  return (
    <header className="bg-white shadow-sm border-b">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-3">
            <h1 className="text-2xl font-bold text-gray-800">Aspera</h1>
          </Link>

          <div className="flex space-x-6">
            <Link to="/" className="font-semibold text-gray-700 hover:text-blue-600 transition-colors">
              Главная
            </Link>
            <Link to="/about" className="font-semibold text-gray-700 hover:text-blue-600 transition-colors">
              О приложении
            </Link>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;