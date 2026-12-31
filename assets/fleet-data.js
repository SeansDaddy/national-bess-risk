// 全国储能电站风险监控平台 · 统一模拟态势数据集（142 座在运场站 / 18.62 GWh）
window.BESS_FLEET_DATA = {
  summary: {
    safetyIndex: 91.4,
    totalStations: 142,
    totalCapacityGWh: 18.62,
    onlineRate: 98.6,
    criticalStations: 3,
    warningStations: 11,
    normalStations: 128,
    activeAlerts: 23,
    unackedCritical: 3,
    avgResponseMin: 4.2,
    slaCompliance: 96.8,
    onDutyEngineers: 84
  },
  dimensions: [
    { id: 'thermal', name: '热失控与消防', short: '热失控/消防', count: 5, critical: 2, warning: 3, trend: '+2', desc: '温升速率异常 / 烟感 / H2与CO气体预警' },
    { id: 'cell', name: '电芯与电池簇健康', short: '电芯/簇健康', count: 8, critical: 1, warning: 7, trend: '+1', desc: '单体压差超限 / SOH衰减 / 绝缘阻值下降' },
    { id: 'grid', name: '电网与设备运行', short: '电网/设备', count: 6, critical: 0, warning: 6, trend: '-1', desc: 'PCS限功率 / BMS离线 / 并网谐波异常' },
    { id: 'sla', name: '告警闭环与运维SLA', short: '闭环/SLA', count: 4, critical: 1, warning: 3, trend: '0', desc: '高危响应超时预警 / 工单待签收 / 备品不足' }
  ],
  gridRegions: [
    { id: 'all', name: '全国总览', stations: 142, gwh: 18.62, risk: 91.4 },
    { id: 'nw', name: '西北电网', stations: 38, gwh: 6.40, risk: 84.2, provinces: ['青海','新疆','宁夏','甘肃','陕西'] },
    { id: 'ec', name: '华东电网', stations: 31, gwh: 4.18, risk: 92.6, provinces: ['江苏','浙江','安徽','福建','上海'] },
    { id: 'nc', name: '华北电网', stations: 29, gwh: 3.52, risk: 89.8, provinces: ['内蒙古','山东','河北','山西','北京','天津'] },
    { id: 'sg', name: '南方电网', stations: 24, gwh: 2.65, risk: 94.1, provinces: ['广东','广西','云南','贵州','海南'] },
    { id: 'cc', name: '华中电网', stations: 13, gwh: 1.24, risk: 95.3, provinces: ['四川','湖北','湖南','河南','江西','重庆'] },
    { id: 'ne', name: '东北电网', stations: 7, gwh: 0.63, risk: 97.0, provinces: ['辽宁','吉林','黑龙江'] }
  ],
  stations: [
    {
      id: 'QH-GEM-01', name: '青海格尔木昆仑共享储能站', province: '青海', region: 'nw',
      lon: 94.90, lat: 36.40, capacityMWh: 800, powerMW: 400, level: 'critical', riskScore: 94,
      dim: 'thermal', statusText: '热失控一级预警',
      metricSummary: '#3 电池舱 B04 簇 · 温升 +4.6℃/min · H₂ 22ppm',
      maxTemp: 58.4, tempRise: '+4.6℃/min', cellDiffMv: 142, soh: 94.2, insulation: '1.8 MΩ', pcsStatus: '降功率 35%',
      gasH2: '22 ppm', leadEngineer: '马志强（西北区值班长）', phone: '内线 8042',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'thermal',
      telemetryWave: [34, 35, 36, 38, 41, 46, 52, 58.4]
    },
    {
      id: 'NM-WLCB-02', name: '内蒙古乌兰察布风储一体化电站', province: '内蒙古', region: 'nc',
      lon: 113.13, lat: 41.00, capacityMWh: 600, powerMW: 300, level: 'critical', riskScore: 89,
      dim: 'thermal', statusText: '热失控一级预警',
      metricSummary: '#7 电池舱 A11 簇 · 单体最高 54.8℃ · CO 15ppm',
      maxTemp: 54.8, tempRise: '+3.1℃/min', cellDiffMv: 98, soh: 95.6, insulation: '2.4 MΩ', pcsStatus: '限流保护中',
      gasH2: '14 ppm', leadEngineer: '巴特尔（蒙西集控）', phone: '内线 8119',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'thermal',
      telemetryWave: [31, 32, 33, 36, 40, 44, 49, 54.8]
    },
    {
      id: 'JS-RD-03', name: '江苏如东沿海电网侧储能站', province: '江苏', region: 'ec',
      lon: 121.18, lat: 32.33, capacityMWh: 400, powerMW: 200, level: 'critical', riskScore: 86,
      dim: 'cell', statusText: '电芯压差严重异常',
      metricSummary: '#2 电池舱 C08 簇 · 压差 218mV · 绝缘 420kΩ',
      maxTemp: 41.2, tempRise: '+0.8℃/min', cellDiffMv: 218, soh: 88.4, insulation: '0.42 MΩ', pcsStatus: '待切出检修',
      gasH2: '2 ppm', leadEngineer: '陈建华（华东运检）', phone: '内线 8205',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'aerial',
      telemetryWave: [68, 74, 85, 102, 134, 165, 192, 218]
    },
    {
      id: 'XJ-HM-04', name: '新疆哈密三塘湖光储基地', province: '新疆', region: 'nw',
      lon: 93.51, lat: 42.82, capacityMWh: 1000, powerMW: 500, level: 'warning', riskScore: 72,
      dim: 'grid', statusText: 'PCS #4 功率受限',
      metricSummary: '逆变模块过温降额 · 输出受限 18%',
      maxTemp: 44.5, tempRise: '+0.9℃/min', cellDiffMv: 64, soh: 96.1, insulation: '4.6 MΩ', pcsStatus: '限功率 82%',
      gasH2: '0 ppm', leadEngineer: '艾力江（哈密场站）', phone: '内线 8310',
      batteryType: '磷酸铁锂 · 风冷', imageMode: 'aerial',
      telemetryWave: [36, 37, 39, 41, 42, 43, 44, 44.5]
    },
    {
      id: 'SD-FC-05', name: '山东肥城调峰独立储能站', province: '山东', region: 'nc',
      lon: 116.77, lat: 36.18, capacityMWh: 500, powerMW: 250, level: 'warning', riskScore: 68,
      dim: 'cell', statusText: 'SOH 衰减速率偏快',
      metricSummary: '#5 簇 SOH 跌至 87.9% · 内阻离散度偏高',
      maxTemp: 37.6, tempRise: '+0.3℃/min', cellDiffMv: 112, soh: 87.9, insulation: '3.1 MΩ', pcsStatus: '正常并网',
      gasH2: '0 ppm', leadEngineer: '刘明远（鲁中运维）', phone: '内线 8402',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'aerial',
      telemetryWave: [94, 93, 92.2, 91.5, 90.4, 89.6, 88.7, 87.9]
    },
    {
      id: 'GD-MZ-06', name: '广东梅州粤东抽蓄配套储能站', province: '广东', region: 'sg',
      lon: 116.12, lat: 24.29, capacityMWh: 300, powerMW: 150, level: 'warning', riskScore: 65,
      dim: 'sla', statusText: '工单响应临近 SLA',
      metricSummary: '除湿机故障告警 · 已派单 14 分钟未签收',
      maxTemp: 36.8, tempRise: '+0.2℃/min', cellDiffMv: 52, soh: 97.4, insulation: '5.2 MΩ', pcsStatus: '正常并网',
      gasH2: '0 ppm', leadEngineer: '林伟杰（粤东班组）', phone: '内线 8512',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'aerial',
      telemetryWave: [34, 34.5, 35, 35.4, 35.8, 36.1, 36.5, 36.8]
    },
    {
      id: 'NX-ZW-07', name: '宁夏中卫腾格里沙漠储能站', province: '宁夏', region: 'nw',
      lon: 105.19, lat: 37.50, capacityMWh: 600, powerMW: 300, level: 'warning', riskScore: 63,
      dim: 'thermal', statusText: '液冷管路温差预警',
      metricSummary: '#1 电池舱进出液温差 7.4℃ · 泵阀流量偏低',
      maxTemp: 43.1, tempRise: '+1.1℃/min', cellDiffMv: 58, soh: 96.8, insulation: '4.9 MΩ', pcsStatus: '正常并网',
      gasH2: '1 ppm', leadEngineer: '周建军（宁夏集控）', phone: '内线 8322',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'thermal',
      telemetryWave: [33, 34, 36, 37.5, 39, 40.8, 42.1, 43.1]
    },
    {
      id: 'ZJ-XS-08', name: '浙江萧山网格侧调频储能站', province: '浙江', region: 'ec',
      lon: 120.26, lat: 30.18, capacityMWh: 200, powerMW: 100, level: 'warning', riskScore: 58,
      dim: 'grid', statusText: 'BMS 支路通信闪断',
      metricSummary: '#4 簇从控板 10 分钟内丢包 6 次',
      maxTemp: 33.4, tempRise: '+0.1℃/min', cellDiffMv: 44, soh: 97.9, insulation: '6.1 MΩ', pcsStatus: '并网运行',
      gasH2: '0 ppm', leadEngineer: '吴晓峰（浙北运检）', phone: '内线 8244',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'aerial',
      telemetryWave: [32, 32.2, 32.5, 32.8, 33.0, 33.1, 33.3, 33.4]
    },
    {
      id: 'HB-ZJK-09', name: '河北张家口冬奥绿电储能站', province: '河北', region: 'nc',
      lon: 114.88, lat: 40.77, capacityMWh: 400, powerMW: 200, level: 'normal', riskScore: 18,
      dim: 'grid', statusText: '并网平稳运行',
      metricSummary: 'SOC 72% · 放电功率 142 MW · 全舱正常',
      maxTemp: 28.4, tempRise: '0.0℃/min', cellDiffMv: 21, soh: 98.4, insulation: '9.2 MΩ', pcsStatus: '正常并网',
      gasH2: '0 ppm', leadEngineer: '张海涛（冀北站长）', phone: '内线 8150',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'aerial',
      telemetryWave: [27.8, 28.0, 28.1, 28.2, 28.3, 28.4, 28.4, 28.4]
    },
    {
      id: 'SC-PZH-10', name: '四川攀枝花水光互补储能站', province: '四川', region: 'cc',
      lon: 101.71, lat: 26.58, capacityMWh: 300, powerMW: 150, level: 'normal', riskScore: 22,
      dim: 'cell', statusText: '并网平稳运行',
      metricSummary: 'SOC 64% · 充电功率 96 MW · 全舱正常',
      maxTemp: 29.8, tempRise: '+0.1℃/min', cellDiffMv: 26, soh: 98.1, insulation: '8.7 MΩ', pcsStatus: '正常并网',
      gasH2: '0 ppm', leadEngineer: '李文博（川南值班）', phone: '内线 8612',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'aerial',
      telemetryWave: [29.0, 29.1, 29.3, 29.4, 29.5, 29.6, 29.7, 29.8]
    },
    {
      id: 'YN-CX-11', name: '云南楚雄新能源共享储能站', province: '云南', region: 'sg',
      lon: 101.54, lat: 25.03, capacityMWh: 400, powerMW: 200, level: 'normal', riskScore: 19,
      dim: 'grid', statusText: '并网平稳运行',
      metricSummary: 'SOC 81% · 待机调频 · 全舱正常',
      maxTemp: 27.6, tempRise: '0.0℃/min', cellDiffMv: 19, soh: 98.9, insulation: '9.8 MΩ', pcsStatus: '正常并网',
      gasH2: '0 ppm', leadEngineer: '杨俊杰（滇中站长）', phone: '内线 8566',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'aerial',
      telemetryWave: [27.2, 27.3, 27.4, 27.5, 27.5, 27.6, 27.6, 27.6]
    },
    {
      id: 'SX-SZ-12', name: '山西朔州火储联合调频电站', province: '山西', region: 'nc',
      lon: 112.43, lat: 39.33, capacityMWh: 200, powerMW: 100, level: 'warning', riskScore: 61,
      dim: 'cell', statusText: '高频调频压差抬头',
      metricSummary: '#3 簇压差 96mV · 建议夜间均衡充电',
      maxTemp: 35.9, tempRise: '+0.4℃/min', cellDiffMv: 96, soh: 91.2, insulation: '4.1 MΩ', pcsStatus: '调频运行',
      gasH2: '0 ppm', leadEngineer: '王晓东（晋北运维）', phone: '内线 8178',
      batteryType: '磷酸铁锂 · 风冷', imageMode: 'aerial',
      telemetryWave: [60, 64, 68, 72, 78, 84, 90, 96]
    },
    {
      id: 'AH-HF-13', name: '安徽合肥庐江独立储能站', province: '安徽', region: 'ec',
      lon: 117.28, lat: 31.25, capacityMWh: 300, powerMW: 150, level: 'normal', riskScore: 16,
      dim: 'grid', statusText: '并网平稳运行',
      metricSummary: 'SOC 58% · 正常调峰 · 全舱正常',
      maxTemp: 26.9, tempRise: '0.0℃/min', cellDiffMv: 18, soh: 99.1, insulation: '10.2 MΩ', pcsStatus: '正常并网',
      gasH2: '0 ppm', leadEngineer: '赵磊（皖中值班）', phone: '内线 8288',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'aerial',
      telemetryWave: [26.5, 26.6, 26.7, 26.8, 26.8, 26.9, 26.9, 26.9]
    },
    {
      id: 'LN-DL-14', name: '辽宁大连庄河海风配套储能站', province: '辽宁', region: 'ne',
      lon: 122.97, lat: 39.69, capacityMWh: 200, powerMW: 100, level: 'normal', riskScore: 14,
      dim: 'grid', statusText: '并网平稳运行',
      metricSummary: 'SOC 69% · 低温预热正常 · 全舱正常',
      maxTemp: 22.4, tempRise: '0.0℃/min', cellDiffMv: 16, soh: 99.2, insulation: '11.0 MΩ', pcsStatus: '正常并网',
      gasH2: '0 ppm', leadEngineer: '孙立伟（辽南运维）', phone: '内线 8705',
      batteryType: '磷酸铁锂 · 液冷', imageMode: 'aerial',
      telemetryWave: [22.1, 22.2, 22.2, 22.3, 22.3, 22.4, 22.4, 22.4]
    }
  ],
  alerts: [
    {
      id: 'ALT-2612-001', stationId: 'QH-GEM-01', stationName: '青海格尔木昆仑共享储能站', province: '青海', region: 'nw',
      level: 'critical', dim: 'thermal', dimLabel: '热失控/消防',
      device: '#3 电池舱 · B04 簇 · 模组 M12',
      title: '单体急剧温升伴随微量氢气析出',
      reading: '58.4℃ (+4.6℃/min) · H₂ 22ppm',
      slaSeconds: 258, status: 'pending', time: '22:34:12'
    },
    {
      id: 'ALT-2612-002', stationId: 'NM-WLCB-02', stationName: '内蒙古乌兰察布风储一体化电站', province: '内蒙古', region: 'nc',
      level: 'critical', dim: 'thermal', dimLabel: '热失控/消防',
      device: '#7 电池舱 · A11 簇 · 模组 M07',
      title: '电池簇局部过热触发一级预警',
      reading: '54.8℃ (+3.1℃/min) · CO 15ppm',
      slaSeconds: 412, status: 'pending', time: '22:31:45'
    },
    {
      id: 'ALT-2612-003', stationId: 'JS-RD-03', stationName: '江苏如东沿海电网侧储能站', province: '江苏', region: 'ec',
      level: 'critical', dim: 'cell', dimLabel: '电芯/簇健康',
      device: '#2 电池舱 · C08 簇',
      title: '单体压差突破 200mV 且对地绝缘下降',
      reading: 'ΔV 218mV · 绝缘 420kΩ',
      slaSeconds: 530, status: 'pending', time: '22:28:09'
    },
    {
      id: 'ALT-2612-004', stationId: 'GD-MZ-06', stationName: '广东梅州粤东抽蓄配套储能站', province: '广东', region: 'sg',
      level: 'warning', dim: 'sla', dimLabel: '闭环/SLA',
      device: '#4 电池舱环境控制单元',
      title: '高湿环境除湿机停机 · 工单待签收超时预警',
      reading: '湿度 78% RH · 已派单 14min',
      slaSeconds: 360, status: 'pending', time: '22:24:00'
    },
    {
      id: 'ALT-2612-005', stationId: 'XJ-HM-04', stationName: '新疆哈密三塘湖光储基地', province: '新疆', region: 'nw',
      level: 'warning', dim: 'grid', dimLabel: '电网/设备',
      device: 'PCS #4 逆变升压一体机',
      title: 'IGBT 散热器过温导致输出功率受限',
      reading: '降额至 82% · 散热 79℃',
      slaSeconds: 980, status: 'pending', time: '22:19:33'
    },
    {
      id: 'ALT-2612-006', stationId: 'NX-ZW-07', stationName: '宁夏中卫腾格里沙漠储能站', province: '宁夏', region: 'nw',
      level: 'warning', dim: 'thermal', dimLabel: '热失控/消防',
      device: '#1 电池舱液冷机组',
      title: '供回液温差偏大，存在局部散热不均风险',
      reading: 'ΔT 7.4℃ · 流量 112 L/min',
      slaSeconds: 1140, status: 'pending', time: '22:15:18'
    },
    {
      id: 'ALT-2612-007', stationId: 'SD-FC-05', stationName: '山东肥城调峰独立储能站', province: '山东', region: 'nc',
      level: 'warning', dim: 'cell', dimLabel: '电芯/簇健康',
      device: '#5 电池舱 · D02 簇',
      title: '电池簇 SOH 月度衰减超基线阈值',
      reading: 'SOH 87.9% · ΔV 112mV',
      slaSeconds: 1420, status: 'pending', time: '22:08:50'
    },
    {
      id: 'ALT-2612-008', stationId: 'ZJ-XS-08', stationName: '浙江萧山网格侧调频储能站', province: '浙江', region: 'ec',
      level: 'warning', dim: 'grid', dimLabel: '电网/设备',
      device: '#4 簇 BMS 从控通信总线',
      title: 'CAN 通信链路瞬时丢包触发告警',
      reading: '丢包 6 次 / 10min',
      slaSeconds: 1680, status: 'pending', time: '21:57:21'
    }
  ],
  // 24小时全国风险演变时序（供时序联动与趋势图使用）
  hourlyRisk: [
    { hour: '00:00', label: '00时 · 谷电充电', riskIdx: 95.8, critical: 0, warning: 5, thermal: 1, loadGW: 8.4 },
    { hour: '04:00', label: '04时 · 满充待机', riskIdx: 96.4, critical: 0, warning: 4, thermal: 1, loadGW: 4.2 },
    { hour: '08:00', label: '08时 · 早高峰放电', riskIdx: 94.1, critical: 1, warning: 7, thermal: 2, loadGW: 11.6 },
    { hour: '12:00', label: '12时 · 午间光伏消纳', riskIdx: 89.2, critical: 2, warning: 13, thermal: 4, loadGW: 14.8 },
    { hour: '16:00', label: '16时 · 晚峰前备调', riskIdx: 92.5, critical: 1, warning: 9, thermal: 3, loadGW: 10.1 },
    { hour: '20:00', label: '20时 · 晚高峰满载', riskIdx: 90.3, critical: 3, warning: 12, thermal: 5, loadGW: 15.9 },
    { hour: '22:30', label: '实时 · 当前态势', riskIdx: 91.4, critical: 3, warning: 11, thermal: 5, loadGW: 12.7 }
  ]
};
