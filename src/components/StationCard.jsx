const StationCard = ({ station, onClick }) => {
  const inspectionCount = station.inspections.length

  return (
    <button
      onClick={onClick}
      className={`rounded-lg shadow-md hover:shadow-xl transition-all duration-300 p-5 text-left transform hover:scale-105 focus:outline-none focus:ring-4 ${
        station.hasData
          ? 'bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300 focus:ring-green-300'
          : 'bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-gray-300 focus:ring-gray-300'
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <h3 className={`text-lg font-semibold ${
          station.hasData ? 'text-gray-900' : 'text-gray-600'
        }`}>
          {station.name}
        </h3>
        <div className={`w-3 h-3 rounded-full ${
          station.hasData ? 'bg-green-500 animate-pulse' : 'bg-gray-400'
        }`}></div>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className={station.hasData ? 'text-green-700 font-medium' : 'text-gray-500'}>
          {station.hasData ? '● 运行中' : '○ 待机中'}
        </span>
        <span className="text-gray-600">
          {inspectionCount} 个检测项
        </span>
      </div>

      {station.hasData && inspectionCount > 0 && (
        <div className="mt-3 pt-3 border-t border-green-200">
          <div className="flex items-center text-green-700 text-xs">
            <span>查看检测明细</span>
            <svg 
              className="w-3 h-3 ml-1" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M9 5l7 7-7 7" 
              />
            </svg>
          </div>
        </div>
      )}
    </button>
  )
}

export default StationCard

