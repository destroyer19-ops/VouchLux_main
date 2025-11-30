import { BeatLoader } from 'react-spinners';

export default function Loading() {
  return (
    <div className="flex items-center justify-center h-screen bg-white">
      <BeatLoader color="#cea24a" /> {/* Vouchlux gold color */}
    </div>
  );
}
