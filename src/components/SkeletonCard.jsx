export default function SkeletonCard() {
  return (
    <div className="bg-white rounded-3xl p-5 border border-gray-100 animate-pulse">
      <div className="aspect-square bg-gray-200 rounded-2xl mb-6"></div>
      <div className="h-6 bg-gray-200 rounded-md w-3/4 mb-4"></div>
      <div className="h-4 bg-gray-200 rounded-md w-1/2 mb-8"></div>
      <div className="flex justify-between items-center">
        <div className="h-8 bg-gray-200 rounded-md w-1/4"></div>
        <div className="h-10 bg-gray-200 rounded-xl w-10"></div>
      </div>
    </div>
  );
}