export default function ChoicePage() {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-start p-6">
      {/* Header */}
      <h1 className="text-xl font-semibold mt-12 text-center" style={{ color: "#97B088" }}>
        What would you like to do on the App
      </h1>
      
      {/* Options */}
      <div className="mt-10 w-full max-w-xs space-y-4">
        {/* Buy */}
        <div className="rounded-2xl p-6 flex items-center space-x-4 shadow" style={{ backgroundColor: "#97B088" }}>
          <span className="text-2xl">👜</span>
          <p className="font-medium text-white">I want to Buy Stuffs</p>
        </div>

        {/* Sell */}
        <div className="rounded-2xl p-6 flex items-center space-x-4 shadow" style={{ backgroundColor: "#97B088" }}>
          <span className="text-2xl">🏷️</span>
          <p className="font-medium text-white">I want to Sell Stuffs</p>
        </div>

        {/* Deliver */}
        <div className="rounded-2xl p-6 flex items-center space-x-4 shadow" style={{ backgroundColor: "#97B088" }}>
          <span className="text-2xl">🛒</span>
          <p className="font-medium text-white">I want to Deliver Stuffs</p>
        </div>
      </div>
    </div>
  );
}
