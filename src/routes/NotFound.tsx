import { Link } from 'react-router-dom';

const NotFound = () => {
    return (
        <div className="min-h-[80vh] flex flex-col items-center justify-center text-center px-4">
            <h1 className="font-serif text-8xl text-[#c9a45e] mb-4">404</h1>
            <h2 className="font-serif text-3xl text-[#0a1f44] mb-6">Destination Not Found</h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
                The page you are looking for has drifted away. Return to our shores to continue your journey.
            </p>
            <Link
                to="/"
                className="bg-[#0a1f44] hover:bg-[#1a3a70] text-white px-8 py-4 uppercase tracking-widest text-sm font-semibold transition"
            >
                Return Home
            </Link>
        </div>
    );
};

export default NotFound;
