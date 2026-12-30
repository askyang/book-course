import React from 'react';
import { ZoneBook } from '../types/curriculum';

interface ZoneWorkflowDiagramProps {
  book: ZoneBook;
  compact?: boolean;
}

interface FlowStage {
  index: string;
  title: string;
  detail: string;
  accent: 'blue' | 'navy' | 'purple' | 'orange';
}

interface ZoneFlowBlueprint {
  diagramTitle: string;
  inputLabel: string;
  outputLabel: string;
  feedbackLabel: string;
  stages: [FlowStage, FlowStage, FlowStage, FlowStage];
}

const ZONE_FLOW_BLUEPRINTS: Record<string, ZoneFlowBlueprint> = {
  'zone-01-datacapture': {
    diagramTitle: '多模态遥操作采集与标准数据集闭环流程',
    inputLabel: '任务工单 · 场景标定',
    outputLabel: '可训练标准数据集 · 质检报告',
    feedbackLabel: '失败反例回流 · 质量抽检与标注一致性复核',
    stages: [
      { index: '01', title: '遥操接入与标定', detail: 'VR/主从映射 · 软限位核验', accent: 'blue' },
      { index: '02', title: '多流同步录制', detail: 'RGB-D · 关节 · 动作同轴', accent: 'purple' },
      { index: '03', title: '清洗切片标注', detail: '缺帧剔除 · 阶段切分标注', accent: 'navy' },
      { index: '04', title: '版本封板交付', detail: '哈希校验 · 抽样回放验收', accent: 'orange' },
    ],
  },
  'zone-02-deployment': {
    diagramTitle: '软件开发、仿真验证与真机受控部署闭环',
    inputLabel: '工程需求 · 统一开发镜像',
    outputLabel: '受控真机验证 · 接口回执日志',
    feedbackLabel: '虚实差异比对 · 参数迭代与安全回退机制',
    stages: [
      { index: '01', title: 'ROS 2 接口打通', detail: '话题/服务封装 · 状态读取', accent: 'blue' },
      { index: '02', title: '感知与规划联调', detail: '视觉定位 · Nav2 / MoveIt 2', accent: 'purple' },
      { index: '03', title: 'Gazebo 仿真预检', detail: '碰撞检测 · 限速边界校验', accent: 'navy' },
      { index: '04', title: '真机受控运行', detail: '急停联锁 · 实时监控验收', accent: 'orange' },
    ],
  },
  'zone-03-maintenance': {
    diagramTitle: '入营安全准入与全生命周期运维保障闭环',
    inputLabel: '整机入场 · 巡检/维保任务',
    outputLabel: '健康放行签单 · 标定与维修台账',
    feedbackLabel: '故障码溯源 · 配置备份回滚与定期预防维护',
    stages: [
      { index: '01', title: '安全准入与断电', detail: '场地净空 · PMU/急停测试', accent: 'blue' },
      { index: '02', title: '结构拆装与接线', detail: '模块定位 · 扭矩/针脚检查', accent: 'purple' },
      { index: '03', title: '零点与手眼标定', detail: '关节归零 · 外参误差复核', accent: 'navy' },
      { index: '04', title: '整机自检放行', detail: '故障复现排查 · 固件归档', accent: 'orange' },
    ],
  },
  'zone-04-cityservice': {
    diagramTitle: '地下综合管廊数字孪生与巡检运维闭环',
    inputLabel: '实景扫描点云 · 管廊工位台账',
    outputLabel: '结构化缺陷工单 · 复巡闭环档案',
    feedbackLabel: '复巡影像比对 · 错例入库与模型迭代更新',
    stages: [
      { index: '01', title: '三维重建与仿真', detail: '点云网格 · 3DGS 物理装配', accent: 'blue' },
      { index: '02', title: '窄廊定位与越障', detail: '室内外过渡 · 禁区步态规划', accent: 'purple' },
      { index: '03', title: '缺陷分割与定位', detail: '裂缝/渗水识别 · 地图投影', accent: 'navy' },
      { index: '04', title: '柜门操作与闭环', detail: '断电柜作业 · 工单复巡关单', accent: 'orange' },
    ],
  },
  'zone-05-power': {
    diagramTitle: '轮式+四足异构协同电力智能巡检闭环',
    inputLabel: '变电/台区资产卡 · 安全围栏',
    outputLabel: '表计温升报告 · 规范交接工单',
    feedbackLabel: '低置信度自动重拍 · 异常越限拦截与复巡核验',
    stages: [
      { index: '01', title: '双载体任务分工', detail: '轮臂柜前作业 · 四足巡杆塔', accent: 'blue' },
      { index: '02', title: '表计与热像识读', detail: '指针/数字OCR · 温差判定', accent: 'purple' },
      { index: '03', title: '无源安全联锁', detail: '虚拟带电拦截 · 断电柜操作', accent: 'navy' },
      { index: '04', title: '告警工单与复巡', detail: '状态机分级 · 归档复测闭环', accent: 'orange' },
    ],
  },
  'zone-06-logistics': {
    diagramTitle: '自主导航与移动双臂复合抓取履约闭环',
    inputLabel: '仓储配送指令 · 货位坐标库',
    outputLabel: '精准到站交付 · 履约节拍统计',
    feedbackLabel: '抓取失败自动恢复 · 动态避障重规划与位姿补偿',
    stages: [
      { index: '01', title: '环境建图与航点', detail: '多点路径规划 · 动静态避障', accent: 'blue' },
      { index: '02', title: '工位精准停靠', detail: '底盘锁定 · 移动操作互锁', accent: 'purple' },
      { index: '03', title: '视觉定位与抓放', detail: '腕部识别 · 坐标变换求解', accent: 'navy' },
      { index: '04', title: '分类交付与核验', detail: '到位回执 · 成功率统计复盘', accent: 'orange' },
    ],
  },
  'zone-07-petrochem': {
    diagramTitle: '高危石化防爆巡检与端云容灾处置闭环',
    inputLabel: '高危分区地图 · 阈值告警规则',
    outputLabel: '多模态异常告警 · 应急处置日志',
    feedbackLabel: '弱网断链自主退守 · 心跳监测与人工授权复位',
    stages: [
      { index: '01', title: '防爆准入与自检', detail: '载荷校核 · 端云边界锁定', accent: 'blue' },
      { index: '02', title: '多点自主巡航', detail: '管架穿行 · 危险区围栏避让', accent: 'purple' },
      { index: '03', title: '热像与气体探测', detail: '温升趋势 · 泄漏浓度分级', accent: 'navy' },
      { index: '04', title: '断网退守与上报', detail: '离线缓存 · 告警证据链归档', accent: 'orange' },
    ],
  },
  'zone-08-specialops': {
    diagramTitle: '非结构化特种环境抵近侦察与应急搜寻闭环',
    inputLabel: '应急灾情指令 · 未知环境入口',
    outputLabel: '热源态势标注图 · 现场侦察包',
    feedbackLabel: '步态安全边界判定 · 遥控人工接管与快速撤离',
    stages: [
      { index: '01', title: '快速抵近与建图', detail: '未知通道感知 · 实时三维建图', accent: 'blue' },
      { index: '02', title: '复杂地形越障', detail: '坡道/瓦砾判定 · 自适应步态', accent: 'purple' },
      { index: '03', title: '先探后近辨识', detail: '热源/气体探测 · 风险评估', accent: 'navy' },
      { index: '04', title: '态势回传与撤离', detail: '地图锚点标注 · 安全返航', accent: 'orange' },
    ],
  },
  'zone-09-manufacturing': {
    diagramTitle: '工业人形柔性装配与人机协作节拍闭环',
    inputLabel: '工艺节拍单 · 工位安全光幕',
    outputLabel: '装配质检结果 · 产线运行看板',
    feedbackLabel: '力控异常柔顺保护 · 节拍瓶颈分析与工艺优化',
    stages: [
      { index: '01', title: '工位识别与对准', detail: '视觉定位 · 双臂工作空间校验', accent: 'blue' },
      { index: '02', title: '全身协同抓取', detail: '腰臂联动 · 末端力控柔顺操作', accent: 'purple' },
      { index: '03', title: '装配与在位质检', detail: '姿态核验 · 缺陷异常分拣', accent: 'navy' },
      { index: '04', title: '节拍监控与交付', detail: '连续运行统计 · 人机协同放行', accent: 'orange' },
    ],
  },
  'zone-10-reception': {
    diagramTitle: '展厅多模态智能迎宾与交互导览闭环',
    inputLabel: '访客唤醒语音 · 展厅知识库',
    outputLabel: '自然问答演绎 · 多点导览闭环',
    feedbackLabel: '误识别二次确认 · 语音打断接管与白名单安全约束',
    stages: [
      { index: '01', title: '音视频唤醒感知', detail: '麦克风VAD · 访客朝向识别', accent: 'blue' },
      { index: '02', title: '多模态意图解析', detail: 'ASR语义 · 知识库检索编排', accent: 'purple' },
      { index: '03', title: '白名单技能调度', detail: '语音播报 · 拟人动作/表情协同', accent: 'navy' },
      { index: '04', title: '自主导览与反馈', detail: '多展点引导 · 交互状态收尾', accent: 'orange' },
    ],
  },
};

const ACCENT_MAP = {
  blue: {
    stroke: '#0030FF',
    fill: '#EEF2FF',
    badgeFill: '#0030FF',
    titleFill: '#1E243B',
  },
  purple: {
    stroke: '#6832FF',
    fill: '#F3EEFF',
    badgeFill: '#6832FF',
    titleFill: '#1E243B',
  },
  navy: {
    stroke: '#251B63',
    fill: '#F1F2F9',
    badgeFill: '#251B63',
    titleFill: '#1E243B',
  },
  orange: {
    stroke: '#FF5A00',
    fill: '#FFF4ED',
    badgeFill: '#FF5A00',
    titleFill: '#1E243B',
  },
} as const;

export const ZoneWorkflowDiagram: React.FC<ZoneWorkflowDiagramProps> = ({ book, compact = false }) => {
  const blueprint = ZONE_FLOW_BLUEPRINTS[book.id] ?? ZONE_FLOW_BLUEPRINTS['zone-01-datacapture'];

  return (
    <div className="w-full rounded-md border border-slate-200 bg-white overflow-hidden">
      {/* Subtle diagram header */}
      <div className="flex items-center justify-between border-b border-slate-100 bg-[#F8FAFF] px-3.5 py-2">
        <div className="flex items-center gap-2 min-w-0">
          <span className="h-2 w-2 shrink-0 rounded-full bg-[#0030FF]" />
          <span className="truncate text-[11px] font-semibold text-[#251B63]">
            {blueprint.diagramTitle}
          </span>
        </div>
        <span className="shrink-0 whitespace-nowrap font-code text-[9.5px] text-slate-400">
          FIG.{book.index}-01
        </span>
      </div>

      {/* Crisp pure-white inline vector architecture diagram */}
      <div className={compact ? 'p-2.5 bg-white' : 'p-3.5 bg-white'}>
        <svg
          viewBox="0 0 680 230"
          className="w-full h-auto block"
          role="img"
          aria-label={`${book.zoneName}功能流程图`}
        >
          <defs>
            <linearGradient id={`dg-grad-${book.id}`} x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#0030FF" />
              <stop offset="55%" stopColor="#6832FF" />
              <stop offset="100%" stopColor="#FF5A00" />
            </linearGradient>
            <marker
              id={`arrow-blue-${book.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#64748B" />
            </marker>
            <marker
              id={`arrow-fb-${book.id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="#0030FF" />
            </marker>
          </defs>

          {/* Subtle blueprint dot grid background */}
          <rect x="0" y="0" width="680" height="230" fill="#FFFFFF" />

          {/* Top Input / Output Metadata Strip */}
          <rect x="16" y="10" width="215" height="24" rx="4" fill="#F8FAFC" stroke="#E2E8F0" strokeWidth="1" />
          <circle cx="29" cy="22" r="3.5" fill="#0030FF" />
          <text x="39" y="25.5" fontSize="10.5" fill="#334155" fontWeight="600">
            输入：{blueprint.inputLabel}
          </text>

          <rect x="424" y="10" width="240" height="24" rx="4" fill="#FFF8F3" stroke="#FED7AA" strokeWidth="1" />
          <circle cx="437" cy="22" r="3.5" fill="#FF5A00" />
          <text x="447" y="25.5" fontSize="10.5" fill="#9A3412" fontWeight="600">
            产出：{blueprint.outputLabel}
          </text>

          {/* Connecting hairline between top badges and stages */}
          <path d="M 92 34 L 92 54" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="3 2" markerEnd={`url(#arrow-blue-${book.id})`} />
          <path d="M 588 58 L 588 38" stroke="#FF5A00" strokeWidth="1.2" strokeDasharray="3 2" markerEnd={`url(#arrow-blue-${book.id})`} />

          {/* Four main functional process nodes */}
          {blueprint.stages.map((stage, idx) => {
            const x = 16 + idx * 166;
            const y = 60;
            const w = 150;
            const h = 92;
            const palette = ACCENT_MAP[stage.accent];

            return (
              <g key={stage.index}>
                {/* Card Shadow / Frame */}
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height={h}
                  rx="6"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="1.1"
                />
                {/* Top Accent Strip */}
                <rect
                  x={x}
                  y={y}
                  width={w}
                  height="24"
                  rx="6"
                  fill={palette.fill}
                />
                <rect
                  x={x}
                  y={y + 18}
                  width={w}
                  height="6"
                  fill={palette.fill}
                />
                <line x1={x} y1={y + 24} x2={x + w} y2={y + 24} stroke="#E2E8F0" strokeWidth="0.9" />

                {/* Step Index Pill */}
                <rect x={x + 8} y={y + 5} width="24" height="14" rx="3" fill={palette.badgeFill} />
                <text
                  x={x + 20}
                  y={y + 15}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="700"
                  fill="#FFFFFF"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {stage.index}
                </text>

                {/* Step Subtitle label in header */}
                <text
                  x={x + 38}
                  y={y + 15.5}
                  fontSize="9.5"
                  fontWeight="600"
                  fill={palette.stroke}
                >
                  核心环节
                </text>

                {/* Stage Title */}
                <text
                  x={x + 10}
                  y={y + 47}
                  fontSize="12.5"
                  fontWeight="700"
                  fill={palette.titleFill}
                >
                  {stage.title}
                </text>

                {/* Stage Detail */}
                <text
                  x={x + 10}
                  y={y + 68}
                  fontSize="10"
                  fill="#475569"
                >
                  {stage.detail.split(' · ')[0]}
                </text>
                {stage.detail.includes(' · ') && (
                  <text
                    x={x + 10}
                    y={y + 82}
                    fontSize="10"
                    fill="#64748B"
                  >
                    {stage.detail.split(' · ')[1]}
                  </text>
                )}

                {/* Connector Arrow to next stage */}
                {idx < 3 && (
                  <line
                    x1={x + w + 2}
                    y1={y + h / 2}
                    x2={x + w + 13}
                    y2={y + h / 2}
                    stroke="#64748B"
                    strokeWidth="1.5"
                    markerEnd={`url(#arrow-blue-${book.id})`}
                  />
                )}
              </g>
            );
          })}

          {/* Closed-Loop Feedback Path along the bottom */}
          <path
            d="M 588 152 L 588 188 Q 588 198 578 198 L 102 198 Q 92 198 92 188 L 92 157"
            fill="none"
            stroke={`url(#dg-grad-${book.id})`}
            strokeWidth="1.6"
            strokeDasharray="5 3"
            markerEnd={`url(#arrow-fb-${book.id})`}
          />

          {/* Feedback Label Pill centered on the return path */}
          <rect
            x="170"
            y="185"
            width="340"
            height="26"
            rx="13"
            fill="#F8FAFF"
            stroke="#C7D2FE"
            strokeWidth="1"
          />
          <text
            x="340"
            y="201.5"
            textAnchor="middle"
            fontSize="10.5"
            fontWeight="600"
            fill="#251B63"
          >
            闭环反馈：{blueprint.feedbackLabel}
          </text>
        </svg>
      </div>
    </div>
  );
};
