import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";
import { BookOpen, BrainCircuit } from "lucide-react";
import useModelStore from "../../store/modelStore";

const Header = () => {
  const { selectedModel, setModel } = useModelStore();

  const handleModelChange = (event) => {
    setModel(event.target.value);
  };

  return (
    <header className="bg-card-light dark:bg-card-dark shadow-md sticky top-0 z-40">
      <div className="container mx-auto flex justify-between items-center p-4">
        <Link to="/" className="flex items-center gap-2">
          <BookOpen className="h-8 w-8 text-primary dark:text-primary-dark" />
          <h1 className="text-xl font-bold text-foreground-light dark:text-foreground-dark hidden sm:block">
            BookBoard
          </h1>
        </Link>
        <div className="flex items-center gap-4">
          <div className="relative flex items-center">
            <BrainCircuit className="absolute left-3 h-5 w-5 text-gray-400 pointer-events-none" />
            <select
              value={selectedModel}
              onChange={handleModelChange}
              className="pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-2 hover:bg-gray-200 dark:hover:bg-gray-700 focus:ring-gray-400 bg-white dark:bg-gray-800 appearance-none transition-colors focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none"
            >
              <option value="gemini">Gemini</option>
              <option value="ollama">Ollama</option>
            </select>
          </div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
};

export default Header;
