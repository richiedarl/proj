export default function ChoicePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start p-6">
      {/* Header */}
      <h1 className="text-xl font-semibold text-teal-900 mt-12 text-center">
        What would you like to do on the App
      </h1>

      {/* Options */}
      <div className="mt-10 w-full max-w-xs space-y-4">
        {/* Buy */}
        <div className="bg-teal-900 text-white rounded-2xl p-6 flex items-center space-x-4 shadow">
          <span className="text-2xl">👜</span>
          <p className="font-medium">I want to Buy Stuffs</p>
        </div>

        {/* Sell */}
        <div className="bg-gray-50 text-green-800 rounded-2xl p-6 flex items-center space-x-4">
          <span className="text-2xl">🏷️</span>
          <p className="font-medium">I want to Sell Stuffs</p>
        </div>

        {/* Deliver */}
        <div className="bg-gray-50 text-green-800 rounded-2xl p-6 flex items-center space-x-4">
          <span className="text-2xl">🛒</span>
          <p className="font-medium">I want to deliver Stuffs</p>
        </div>
      </div>
    </div>
  );
}
