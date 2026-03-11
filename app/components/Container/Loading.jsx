import { Heart } from 'lucide-react';

const Loading = () => {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-rose-50">
      <div className="relative flex justify-center items-center">
        <Heart className="w-16 h-16 text-rose-500 fill-rose-500 animate-ping absolute opacity-75" />
        <Heart className="w-16 h-16 text-rose-600 fill-rose-600 relative z-10" />
      </div>
      <p className="mt-8 text-rose-800 font-serif font-medium animate-pulse">
        Preparing our invitation...
      </p>
    </div>
  );
};

export default Loading;