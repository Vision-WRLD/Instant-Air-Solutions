import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center px-6">
      <div className="text-center">
        <div className="text-7xl font-extrabold text-zinc-100">404</div>
        <h1 className="mt-4 text-2xl font-bold text-zinc-900">Page not found</h1>
        <p className="mt-2 text-zinc-500">The page you're looking for doesn't exist or has been moved.</p>
        <Link
          to="/"
          className="btn btn-dark mt-8"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Home
        </Link>
      </div>
    </div>
  );
}
