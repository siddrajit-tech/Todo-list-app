import { Check } from "lucide-react";

function EmptyState() {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
        <Check className="w-8 h-8 text-gray-400" />
      </div>
      <p className="text-lg text-gray-600 mb-1">No todos yet</p>
      <p className="text-sm text-gray-500">Add one above to get started!</p>
    </div>
  );
}

export default EmptyState;
