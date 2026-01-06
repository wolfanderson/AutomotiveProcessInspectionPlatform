// 汽车产线工艺检测看板 Mock 数据
export const mockData = [
  {
    id: "stamping",
    name: "冲压车间",
    stations: [
      {
        id: "station_press_01",
        name: "冲压工位1",
        hasData: true,
        inspections: [
          { name: "板材厚度检测", status: "ok" },
          { name: "冲压压力监控", status: "ok" },
          { name: "模具磨损检测", status: "warning" }
        ]
      },
      {
        id: "station_press_02",
        name: "冲压工位2",
        hasData: true,
        inspections: [
          { name: "板材厚度检测", status: "ok" },
          { name: "冲压压力监控", status: "ok" }
        ]
      },
      {
        id: "station_press_03",
        name: "冲压工位3",
        hasData: false,
        inspections: []
      },
      {
        id: "station_trim",
        name: "修边工位",
        hasData: true,
        inspections: [
          { name: "边缘质量检测", status: "ok" }
        ]
      }
    ]
  },
  {
    id: "welding",
    name: "焊装车间",
    stations: [
      {
        id: "station_weld_01",
        name: "点焊工位1",
        hasData: true,
        inspections: [
          { name: "焊接电流监控", status: "ok" },
          { name: "焊点质量检测", status: "ok" },
          { name: "机器人位置校准", status: "ok" }
        ]
      },
      {
        id: "station_weld_02",
        name: "点焊工位2",
        hasData: true,
        inspections: [
          { name: "焊接电流监控", status: "ok" },
          { name: "焊点质量检测", status: "error" }
        ]
      },
      {
        id: "station_weld_03",
        name: "点焊工位3",
        hasData: false,
        inspections: []
      },
      {
        id: "station_laser",
        name: "激光焊接工位",
        hasData: true,
        inspections: [
          { name: "激光功率监控", status: "ok" },
          { name: "焊缝质量检测", status: "ok" }
        ]
      },
      {
        id: "station_body",
        name: "白车身组装",
        hasData: true,
        inspections: [
          { name: "车身尺寸检测", status: "ok" },
          { name: "装配精度检测", status: "warning" }
        ]
      }
    ]
  },
  {
    id: "painting",
    name: "涂装车间",
    stations: [
      {
        id: "station_prep",
        name: "预处理工位",
        hasData: true,
        inspections: [
          { name: "脱脂效果检测", status: "ok" },
          { name: "磷化膜厚度", status: "ok" }
        ]
      },
      {
        id: "station_primer",
        name: "底漆喷涂",
        hasData: true,
        inspections: [
          { name: "漆膜厚度检测", status: "ok" },
          { name: "喷涂均匀性检测", status: "ok" }
        ]
      },
      {
        id: "station_color",
        name: "面漆喷涂",
        hasData: true,
        inspections: [
          { name: "漆膜厚度检测", status: "ok" },
          { name: "色差检测", status: "ok" },
          { name: "光泽度检测", status: "warning" }
        ]
      },
      {
        id: "station_clear",
        name: "清漆喷涂",
        hasData: false,
        inspections: []
      },
      {
        id: "station_bake",
        name: "烘烤工位",
        hasData: true,
        inspections: [
          { name: "烘烤温度监控", status: "ok" },
          { name: "烘烤时间监控", status: "ok" }
        ]
      }
    ]
  },
  {
    id: "assembly",
    name: "总装车间",
    stations: [
      {
        id: "station_door",
        name: "裸车门安装",
        hasData: true,
        inspections: [
          { name: "机械臂AI拍照", status: "ok" },
          { name: "安装位置精度", status: "ok" },
          { name: "螺栓扭矩检测", status: "ok" }
        ]
      },
      {
        id: "station_wipers",
        name: "雨刮安装",
        hasData: false,
        inspections: []
      },
      {
        id: "station_engine",
        name: "发动机安装",
        hasData: true,
        inspections: [
          { name: "安装位置检测", status: "ok" },
          { name: "连接件扭矩", status: "ok" },
          { name: "管路连接检测", status: "warning" }
        ]
      },
      {
        id: "station_transmission",
        name: "变速箱安装",
        hasData: true,
        inspections: [
          { name: "安装位置检测", status: "ok" },
          { name: "油液加注检测", status: "ok" }
        ]
      },
      {
        id: "station_wheels",
        name: "轮胎安装",
        hasData: true,
        inspections: [
          { name: "轮胎压力检测", status: "ok" },
          { name: "螺栓扭矩检测", status: "ok" }
        ]
      },
      {
        id: "station_interior",
        name: "内饰安装",
        hasData: true,
        inspections: [
          { name: "座椅安装检测", status: "ok" },
          { name: "仪表板安装", status: "ok" },
          { name: "线束连接检测", status: "ok" }
        ]
      },
      {
        id: "station_electronics",
        name: "电子系统安装",
        hasData: true,
        inspections: [
          { name: "ECU连接检测", status: "ok" },
          { name: "传感器校准", status: "ok" },
          { name: "线束完整性", status: "error" }
        ]
      },
      {
        id: "station_lighting",
        name: "灯光系统",
        hasData: false,
        inspections: []
      },
      {
        id: "station_final",
        name: "最终检测",
        hasData: true,
        inspections: [
          { name: "整车功能检测", status: "ok" },
          { name: "外观质量检测", status: "ok" },
          { name: "路试准备", status: "ok" }
        ]
      }
    ]
  }
];

