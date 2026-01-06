import { useState } from 'react'
import { mockData } from '../data/mockData'
import WorkshopCard from './WorkshopCard'
import StationCard from './StationCard'
import InspectionList from './InspectionList'

const Dashboard = () => {
  const [selectedWorkshop, setSelectedWorkshop] = useState(null)
  const [selectedStation, setSelectedStation] = useState(null)

  // Level 1: 概览视图 - 显示所有车间
  if (!selectedWorkshop) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              汽车产线工艺检测看板
            </h1>
            <p className="text-gray-600">请选择车间查看工位详情</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {mockData.map((workshop) => (
              <WorkshopCard
                key={workshop.id}
                workshop={workshop}
                onClick={() => setSelectedWorkshop(workshop)}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Level 2: 工位详情视图
  if (!selectedStation) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
        <div className="max-w-7xl mx-auto">
          {/* 面包屑导航 */}
          <div className="mb-6 flex items-center space-x-2 text-sm">
            <button
              onClick={() => {
                setSelectedWorkshop(null)
                setSelectedStation(null)
              }}
              className="text-blue-600 hover:text-blue-800 font-medium"
            >
              概览
            </button>
            <span className="text-gray-400">/</span>
            <span className="text-gray-700 font-medium">{selectedWorkshop.name}</span>
          </div>

          <div className="mb-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-2">
              {selectedWorkshop.name}
            </h2>
            <p className="text-gray-600">
              共 {selectedWorkshop.stations.length} 个工位
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {selectedWorkshop.stations.map((station) => (
              <StationCard
                key={station.id}
                station={station}
                onClick={() => setSelectedStation(station)}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  // Level 3: 检测明细视图
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-6">
      <div className="max-w-7xl mx-auto">
        {/* 面包屑导航 */}
        <div className="mb-6 flex items-center space-x-2 text-sm">
          <button
            onClick={() => {
              setSelectedWorkshop(null)
              setSelectedStation(null)
            }}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            概览
          </button>
          <span className="text-gray-400">/</span>
          <button
            onClick={() => setSelectedStation(null)}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            {selectedWorkshop.name}
          </button>
          <span className="text-gray-400">/</span>
          <span className="text-gray-700 font-medium">{selectedStation.name}</span>
        </div>

        <div className="mb-6">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            {selectedStation.name}
          </h2>
          <p className="text-gray-600">
            {selectedWorkshop.name} · 检测明细
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* 工位信息卡片 */}
          <div className="lg:col-span-1">
            <div className={`rounded-lg shadow-lg p-6 ${
              selectedStation.hasData 
                ? 'bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-300' 
                : 'bg-gradient-to-br from-gray-100 to-gray-200 border-2 border-gray-300'
            }`}>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-xl font-semibold text-gray-900">
                  {selectedStation.name}
                </h3>
                <div className={`w-4 h-4 rounded-full ${
                  selectedStation.hasData ? 'bg-green-500' : 'bg-gray-400'
                }`}></div>
              </div>
              <p className={`text-sm font-medium ${
                selectedStation.hasData ? 'text-green-700' : 'text-gray-600'
              }`}>
                {selectedStation.hasData ? '● 运行中' : '○ 待机中'}
              </p>
              <p className="text-sm text-gray-600 mt-2">
                检测项数量: {selectedStation.inspections.length}
              </p>
            </div>
          </div>

          {/* 检测明细列表 */}
          <div className="lg:col-span-2">
            <InspectionList inspections={selectedStation.inspections} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

