import { AlertCircle, X } from "lucide-react";

function ErrorState({ error, onClose }) {
  return (
    <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg flex items-start gap-3">
      <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
      <div className="flex-1">
        <p className="text-red-800 font-medium">Error</p>
        <p className="text-red-600 text-sm">{error}</p>
      </div>
      <button onClick={onClose} className="text-red-400 hover:text-red-600">
        <X className="w-4 h-4 cursor-pointer" />
      </button>
    </div>
  );
}

export default ErrorState;
