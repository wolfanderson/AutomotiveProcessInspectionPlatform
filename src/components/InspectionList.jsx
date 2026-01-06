const InspectionList = ({ inspections }) => {
  if (inspections.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-md p-8 text-center">
        <div className="text-gray-400 mb-2">
          <svg 
            className="w-16 h-16 mx-auto" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" 
            />
          </svg>
        </div>
        <p className="text-gray-500 text-lg">暂无检测数据</p>
        <p className="text-gray-400 text-sm mt-1">该工位当前处于待机状态</p>
      </div>
    )
  }

  const getStatusColor = (status) => {
    switch (status) {
      case 'ok':
        return 'bg-green-100 text-green-800 border-green-300'
      case 'warning':
        return 'bg-yellow-100 text-yellow-800 border-yellow-300'
      case 'error':
        return 'bg-red-100 text-red-800 border-red-300'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-300'
    }
  }

  const getStatusIcon = (status) => {
    switch (status) {
      case 'ok':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
          </svg>
        )
      case 'warning':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
          </svg>
        )
      case 'error':
        return (
          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
          </svg>
        )
      default:
        return null
    }
  }

  const getStatusText = (status) => {
    switch (status) {
      case 'ok':
        return '正常'
      case 'warning':
        return '警告'
      case 'error':
        return '异常'
      default:
        return '未知'
    }
  }

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="mb-6">
        <h3 className="text-xl font-bold text-gray-900 mb-1">检测明细</h3>
        <p className="text-sm text-gray-600">共 {inspections.length} 项检测</p>
      </div>

      <div className="space-y-3">
        {inspections.map((inspection, index) => (
          <div
            key={index}
            className={`border-2 rounded-lg p-4 transition-all duration-200 hover:shadow-md ${getStatusColor(inspection.status)}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className={`flex-shrink-0 ${getStatusColor(inspection.status).split(' ')[1]}`}>
                  {getStatusIcon(inspection.status)}
                </div>
                <div>
                  <h4 className="font-semibold text-gray-900">
                    {inspection.name}
                  </h4>
                  <p className="text-xs text-gray-600 mt-0.5">
                    检测项 #{index + 1}
                  </p>
                </div>
              </div>
              
              <div className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(inspection.status)}`}>
                {getStatusText(inspection.status)}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 统计信息 */}
      <div className="mt-6 pt-6 border-t border-gray-200">
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold text-green-600">
              {inspections.filter(i => i.status === 'ok').length}
            </div>
            <div className="text-xs text-gray-600 mt-1">正常</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-yellow-600">
              {inspections.filter(i => i.status === 'warning').length}
            </div>
            <div className="text-xs text-gray-600 mt-1">警告</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-red-600">
              {inspections.filter(i => i.status === 'error').length}
            </div>
            <div className="text-xs text-gray-600 mt-1">异常</div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default InspectionList

