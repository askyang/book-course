export interface RobotVisualAsset {
  key: string;
  brand: string;
  model: string;
  morphology: string;
  imageUrl: string;
  capabilitySummary: string;
}

/**
 * 书籍开本与装帧对比示意图（用户上传原图）
 * - ordinaryBook: 普通胶装书籍版（B5 185×260mm · 360页厚本教材参考）
 * - saddleStitch: 骑马钉实训样册版（B5 185×260mm · 20–30页轻薄平摊首推版式）
 */
export const BOOK_LAYOUT_IMAGES = {
  ordinaryBook: '/assets/aistudio/____1-______193807bd.webp',
  saddleStitch: '/assets/aistudio/____2-_____43990fbd.webp',
} as const;

/**
 * 雄安人工智能实训基地实景建筑外观图（用于各册 B5 样书封底机构形象展示）
 */
export const BASE_BUILDING_IMAGE = '/assets/aistudio/______________07ca3dfe.jpeg';

/**
 * 全基地白底实拍机器人载体图库
 * 所有图片均经人工视觉核对：纯白/浅白影棚底色，与 B5 纸质书页无缝融合；
 * 严格聚焦“平台形态与承训功能”，不标注具体采购台数（支持基地后续持续扩容）。
 */
export const ROBOT_VISUAL_ASSETS: Record<string, RobotVisualAsset> = {
  walkerS2: {
    key: 'walkerS2',
    brand: '优必选',
    model: 'Walker S2',
    morphology: '全尺寸双足人形',
    imageUrl: '/assets/aistudio/_____-___-WalkerS2-img1_5e9e6059.jpg',
    capabilitySummary: '全身协同遥操、工位自主分拣、高阶迎宾导览与全身平衡控制实训',
  },
  kuavo5: {
    key: 'kuavo5',
    brand: '乐聚',
    model: 'Kuavo 5',
    morphology: '全尺寸双足人形',
    imageUrl: '/assets/aistudio/_____-___-WalkerS2-img2_29a17658.jpg',
    capabilitySummary: '工业级双足运动控制、全身多模态示范采集与柔性制造工位协同验证',
  },
  kuavo5w: {
    key: 'kuavo5w',
    brand: '乐聚',
    model: 'Kuavo 5-W',
    morphology: '轮式升降双臂',
    imageUrl: '/assets/aistudio/__-__-Kuavo5w-img2_b8a7ecfb.jpg',
    capabilitySummary: '全向移动底盘、多高度升降对位与配电柜/货架复合操作实训',
  },
  cruzrY1: {
    key: 'cruzrY1',
    brand: '优必选',
    model: 'Cruzr Y1',
    morphology: '轮式升降双臂',
    imageUrl: '/assets/aistudio/__-___-CruzrY1-img2_64424f29.jpg',
    capabilitySummary: '开放全套导航与作业接口，承担自主建图、多点巡航及仓储物料搬运',
  },
  agibotG2: {
    key: 'agibotG2',
    brand: '智元',
    model: '精灵 G2',
    morphology: '轮式双臂具身平台',
    imageUrl: '/assets/aistudio/__-__-__G2-img2_52dfb507.jpg',
    capabilitySummary: 'VR 遥操作高频数采、腕部视觉伺服抓取与精细双臂协同装配',
  },
  quantum1Pro: {
    key: 'quantum1Pro',
    brand: '自变量',
    model: '量子 1 号 Pro',
    morphology: '轮式双臂具身平台',
    imageUrl: '/assets/aistudio/__-___-__1_Pro-img1_b46810eb.jpg',
    capabilitySummary: '双臂移动操作、长程精细物流分拣与端到端具身策略验证载体',
  },
  x30pro: {
    key: 'x30pro',
    brand: '云深处',
    model: '绝影 X30',
    morphology: '工业级四足平台',
    imageUrl: '/assets/aistudio/___-__-___-__X30-img2_772be2e7.jpg',
    capabilitySummary: '全天候非结构化地形越障、管廊/电力/石化防爆巡检与载荷扩展',
  },
  lynxM20: {
    key: 'lynxM20',
    brand: '云深处',
    model: '山猫 M20',
    morphology: '轮足复合四足平台',
    imageUrl: '/assets/aistudio/___-__-___-__M20-img1_a756ed76.jpg',
    capabilitySummary: '高速轮行与足式越障无缝切换，胜任狭窄管廊与复杂室外综合巡检',
  },
  roban2: {
    key: 'roban2',
    brand: '乐聚',
    model: 'Roban2',
    morphology: '科研教学型小双足',
    imageUrl: '/assets/aistudio/___-__-Roban2-img1_f89663ce.jpg',
    capabilitySummary: '开源 ROS 2 教学栈、仿真实机策略迁移、VLA 微调部署与模块化拆装',
  },
  walkerC1: {
    key: 'walkerC1',
    brand: '优必选',
    model: 'Walker C1',
    morphology: '交互型小双足人形',
    imageUrl: '/assets/aistudio/___-___-WalkerC1-img2_f3bff011.jpg',
    capabilitySummary: '多模态语音对话、自然肢体编排与展厅迎宾导览互动实训',
  },
  lingxiX2: {
    key: 'lingxiX2',
    brand: '智元',
    model: '灵犀 X2',
    morphology: '敏捷交互小双足',
    imageUrl: '/assets/aistudio/___-__-__X2-img1_4ac5164c.jpg',
    capabilitySummary: 'ROS 2 感知与动作编排、语音意图闭环控制与轻量化运维诊断实训',
  },
};

/**
 * 根据书稿中的品牌与型号名称自动匹配对应白底产品实拍图
 */
export function matchRobotVisual(brand: string, model: string): RobotVisualAsset | null {
  const combined = `${brand} ${model}`.toLowerCase();

  if (combined.includes('kuavo 5-w') || combined.includes('kuavo-lb') || combined.includes('5-w')) {
    return ROBOT_VISUAL_ASSETS.kuavo5w;
  }
  if (combined.includes('kuavo')) {
    return ROBOT_VISUAL_ASSETS.kuavo5;
  }
  if (combined.includes('walker s2') || combined.includes('s2')) {
    return ROBOT_VISUAL_ASSETS.walkerS2;
  }
  if (combined.includes('walker c1') || combined.includes('c1')) {
    return ROBOT_VISUAL_ASSETS.walkerC1;
  }
  if (combined.includes('cruzr') || combined.includes('y1')) {
    return ROBOT_VISUAL_ASSETS.cruzrY1;
  }
  if (combined.includes('精灵') || combined.includes('g2')) {
    return ROBOT_VISUAL_ASSETS.agibotG2;
  }
  if (combined.includes('量子') || combined.includes('自变量')) {
    return ROBOT_VISUAL_ASSETS.quantum1Pro;
  }
  if (combined.includes('x30') || combined.includes('绝影')) {
    return ROBOT_VISUAL_ASSETS.x30pro;
  }
  if (combined.includes('m20') || combined.includes('山猫')) {
    return ROBOT_VISUAL_ASSETS.lynxM20;
  }
  if (combined.includes('roban')) {
    return ROBOT_VISUAL_ASSETS.roban2;
  }
  if (combined.includes('灵犀') || combined.includes('x2')) {
    return ROBOT_VISUAL_ASSETS.lingxiX2;
  }
  return null;
}

/**
 * 为每个区域提供固定精选的 4 张白底载体实拍图（2×2 图谱排版，仅展示形态与功能，不显示数量）
 */
export const ZONE_GALLERY_KEYS: Record<string, Array<{ assetKey: string; functionalRole: string }>> = {
  'zone-01-datacapture': [
    { assetKey: 'agibotG2', functionalRole: 'VR 遥操作高频数采与双臂协同示范载体' },
    { assetKey: 'kuavo5', functionalRole: '全尺寸人形多模态动作同步采集平台' },
    { assetKey: 'walkerS2', functionalRole: '工业级双足工位作业示范与数据回放载体' },
    { assetKey: 'quantum1Pro', functionalRole: '轮式双臂柔性操作样本采集与策略评测平台' },
  ],
  'zone-02-deployment': [
    { assetKey: 'lingxiX2', functionalRole: 'ROS 2 节点通信、视觉感知与 SDK 接口开发载体' },
    { assetKey: 'roban2', functionalRole: '仿真验证、动作编排与端侧策略部署验证载体' },
    { assetKey: 'cruzrY1', functionalRole: '自主建图、Nav2 导航与移动抓取联调平台' },
    { assetKey: 'lynxM20', functionalRole: '轮足步态控制与自主巡航开发验证载体' },
  ],
  'zone-03-maintenance': [
    { assetKey: 'roban2', functionalRole: '模块化整机结构拆装与关节零点标定载体' },
    { assetKey: 'lingxiX2', functionalRole: 'PMU 电源监控、传感器自检与急停复位实训平台' },
    { assetKey: 'lynxM20', functionalRole: '执行器传动结构认知与现场运维排查载体' },
    { assetKey: 'kuavo5w', functionalRole: '轮式底盘供电回路检查与整机健康诊断平台' },
  ],
  'zone-04-cityservice': [
    { assetKey: 'lynxM20', functionalRole: '轮足切换狭窄管廊巡检与坡道台阶越障载体' },
    { assetKey: 'x30pro', functionalRole: '非结构化市政管廊缺陷感知与复杂路面巡检平台' },
    { assetKey: 'kuavo5w', functionalRole: '管廊断电实训柜精准停靠与末端阀钮操作载体' },
    { assetKey: 'cruzrY1', functionalRole: '城市公共服务大厅动态避障导航与多机协同平台' },
  ],
  'zone-05-power': [
    { assetKey: 'kuavo5w', functionalRole: '断电配电柜前精准停靠、表计识读与模拟操作载体' },
    { assetKey: 'x30pro', functionalRole: '室外杆塔通道自主巡视与热成像温度异常排查平台' },
    { assetKey: 'walkerS2', functionalRole: '变电站双足越障适应与综合巡检演示载体' },
    { assetKey: 'lynxM20', functionalRole: '配电台区与室外长距通道快速轮足切换巡检载体' },
  ],
  'zone-06-logistics': [
    { assetKey: 'cruzrY1', functionalRole: '多航点自主配送、货架停靠与动态避障执行平台' },
    { assetKey: 'agibotG2', functionalRole: '腕部视觉定位分拣与双臂协同料箱搬运载体' },
    { assetKey: 'quantum1Pro', functionalRole: '移动复合操作与全流程仓储履约实训平台' },
    { assetKey: 'kuavo5w', functionalRole: '多高度升降料架对位与重型周转箱搬运协同载体' },
  ],
  'zone-07-petrochem': [
    { assetKey: 'x30pro', functionalRole: '高危装置区防爆巡检、红外测温与气体监测载体' },
    { assetKey: 'lynxM20', functionalRole: '多工况管廊快速抵近侦察与断网安全退守平台' },
    { assetKey: 'kuavo5w', functionalRole: '模拟仪表盘视觉读数与断电阀门开关应急操作载体' },
    { assetKey: 'cruzrY1', functionalRole: '厂区外围常规通道自主建图巡航与多点协同平台' },
  ],
  'zone-08-specialops': [
    { assetKey: 'x30pro', functionalRole: '废墟瓦砾越障搜救、热源生命体征定位与环境建图载体' },
    { assetKey: 'lynxM20', functionalRole: '大范围快速机动抵近与复杂地形应急物资侦察平台' },
    { assetKey: 'walkerS2', functionalRole: '狭小建筑通道直立通行与模拟救援工具递送载体' },
    { assetKey: 'kuavo5', functionalRole: '全尺寸双足非结构化应急破障评估与协同演练平台' },
  ],
  'zone-09-manufacturing': [
    { assetKey: 'walkerS2', functionalRole: '产线柔性上下料、工位协同装配与全身力控载体' },
    { assetKey: 'kuavo5', functionalRole: '多工序长程节拍执行与工业人形技能编排平台' },
    { assetKey: 'agibotG2', functionalRole: '精密零部件双臂分拣与视觉质检协同载体' },
    { assetKey: 'quantum1Pro', functionalRole: '混线多品种柔顺装配与端到端操作策略验证平台' },
  ],
  'zone-10-reception': [
    { assetKey: 'walkerC1', functionalRole: '展厅多模态语音交互、自然问答与迎宾礼仪载体' },
    { assetKey: 'lingxiX2', functionalRole: '动作编排演绎、语音技能编排与互动导览平台' },
    { assetKey: 'walkerS2', functionalRole: '大型展厅全尺寸人形主动迎宾与多点导览载体' },
    { assetKey: 'cruzrY1', functionalRole: '大空间高频次自主领航讲解与社交距离避障载体' },
  ],
};
