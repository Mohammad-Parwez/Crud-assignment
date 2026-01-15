import { Link } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="bg-blue-600 text-white shadow-md">
            <div className="container mx-auto px-4 py-3 flex justify-between items-center">
                <Link to="/" className="text-2xl font-bold tracking-tight">
                    Contact<span className="text-blue-200">Manager</span>
                </Link>
                <Link
                    to="/add"
                    className="bg-white text-blue-600 px-4 py-2 rounded-md font-medium hover:bg-blue-50 transition-colors"
                >
                    Add Contact
                </Link>
            </div>
        </nav>
    );
};

export default Navbar;
