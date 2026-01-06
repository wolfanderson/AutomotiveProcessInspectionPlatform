const WorkshopCard = ({ workshop, onClick }) => {
  const activeStations = workshop.stations.filter(s => s.hasData).length
  const totalStations = workshop.stations.length

  return (
    <button
      onClick={onClick}
      className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-6 text-left transform hover:scale-105 focus:outline-none focus:ring-4 focus:ring-blue-300"
    >
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-2xl font-bold text-gray-900">{workshop.name}</h3>
        <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
          <span className="text-white font-bold text-lg">
            {workshop.name.charAt(0)}
          </span>
        </div>
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-gray-600 text-sm">工位总数</span>
          <span className="text-gray-900 font-semibold">{totalStations}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 text-sm">运行中</span>
          <span className="text-green-600 font-semibold">{activeStations}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-gray-600 text-sm">待机中</span>
          <span className="text-gray-400 font-semibold">
            {totalStations - activeStations}
          </span>
        </div>
      </div>

      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center text-blue-600 text-sm font-medium">
          <span>查看详情</span>
          <svg 
            className="w-4 h-4 ml-2" 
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
    </button>
  )
}

export default WorkshopCard

