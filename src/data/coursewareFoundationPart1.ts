import { CoursewareBundle } from '../types/curriculum';

export const FOUNDATION_COURSEWARE_PART1: CoursewareBundle[] = [
  {
    id: 'fm-01',
    code: 'UNIT 01',
    title: '机器人认知与应用场景',
    track: 'foundation',
    partOrGroup: '基础班 · 模块 A（第 1–2 章）',
    zone: '设备运维区（维修区）',
    hardware: 'Roban2-D、山猫 M20S、Kuavo 5-W、灵犀 X2、Walker C1；机械臂图册',
    level: 'L1',
    slides: [
      {
        id: 'fm01-s1',
        slideNumber: 1,
        layout: 'cover',
        kicker: '基础班 1.0 · 单元 01 · 对应第 1–2 章',
        title: '机器人认知与应用场景',
        subtitle: '认识人形、四足、轮式与机械臂四大本体形态，理解具身智能“感知—决策—控制—执行”闭环',
        callout: '授课区域：设备运维区（维修区） · 能力层级：L1',
        speakerNotes: '开场引导学员环顾设备运维区陈列的多形态本体，强调本单元以实物结构观察与只读状态演示为主，不进行越权通电操作。',
      },
      {
        id: 'fm01-s2',
        slideNumber: 2,
        layout: 'concept',
        kicker: '核心概念 · 1.2 节',
        title: '从传统工业机器人到具身智能机器人',
        bullets: [
          '传统工业机器人：依赖结构化围栏与固定示教点位，高精度重复作业但缺乏环境泛化能力。',
          '传统服务机器人：具备基础地图导航与固定语音问答，但缺少灵巧物理交互与末端操作能力。',
          '具身智能机器人：拥有物理载体，通过多模态感知理解非结构化环境，自主决策并执行物理交互闭环。',
          '实训基地定位：打通“仿真预演 80% + 受控真机 20%”的工程化训练路径，对接十大真实行业场景。',
        ],
        callout: '关键区分：具身智能的核心在于“物理本体 × 环境感知 × 闭环交互”的深度耦合。',
        speakerNotes: '结合基地十大实训区（管廊、电力、物流、石化、制造、迎宾等）案例对比三代机器人差异。',
      },
      {
        id: 'fm01-s3',
        slideNumber: 3,
        layout: 'table',
        kicker: '本体形态对照 · 1.3 节',
        title: '基地四大核心形态与典型代表平台',
        tableData: {
          headers: ['形态类别', '基地典型适配平台', '核心优势', '典型落地场景'],
          rows: [
            ['双足人形', 'Walker S2 / Kuavo 5 / 灵犀 X2 / Roban2-D', '兼容人类通道与工具，兼具交互与双臂协同', '迎宾导览、工业拆码垛、异构数采'],
            ['轮足 / 四足', '云深处 山猫 M20S / 绝影 X30（可配 RM65 臂）', '强越障、抗倾倒，适应台阶、坡道与狭窄管廊', '地下综合管廊、杆塔线路、应急巡检'],
            ['轮式 / 轮式双臂', '智元 精灵 G2 / 乐聚 Kuavo 5-W / 量子 1 号 Pro', '移动平稳、续航长、停靠精度高，适合移动操作', '能源电力、物流分拣、石化、产线上下料'],
            ['固定协作机械臂', '睿尔曼六轴/七轴力控机械臂 + RGB-D + 夹爪', '力控柔顺、桌面高精度定位，易于教学与二次开发', '视觉分拣、手眼标定、精细抓取入门'],
          ],
        },
        speakerNotes: '不要强调单区设备台数（未来会持续扩充），重点引导学员识别不同形态的自由度与场景适配边界。',
      },
      {
        id: 'fm01-s4',
        slideNumber: 4,
        layout: 'architecture',
        kicker: '系统闭环 · 1.4 & 2.4 节',
        title: '具身智能“感知—决策—控制—执行”全链路',
        flowSteps: [
          { label: '01 多源感知', desc: 'RGB-D 视觉、激光雷达点云、IMU 姿态、关节编码器与力矩传感器实时采样' },
          { label: '02 认知决策', desc: '多模态理解、有限状态机或 VLA 策略将任务指令拆解为白名单技能序列' },
          { label: '03 规划控制', desc: 'Nav2 路径规划、MoveIt 2 轨迹插值、底层 PID/MPC 与步态平衡解算' },
          { label: '04 物理执行与反馈', desc: '驱动器与减速器带动连杆/夹爪动作，经状态回执闭环上报任务成败' },
        ],
        callout: '现场案例：灵犀 X2 接收“挥手致意”指令 → 状态校验 → 运动规划 → 关节执行 → 返回执行成功回执。',
        speakerNotes: '配合 1.4 节离线时间戳样本，带领学员追踪同一条指令在四个环节的毫秒级时间线。',
      },
      {
        id: 'fm01-s5',
        slideNumber: 5,
        layout: 'code',
        kicker: '只读状态核验 · 2.2 节',
        title: '使用 ROS 2 只读命令快速体检机器人传感器',
        codeSnippet: {
          language: 'bash',
          filename: 'terminal_readonly_inspect.sh',
          code: `# 1. 列出当前在线的机器人核心状态与传感话题
ros2 topic list | grep -E "pmu|imu|joint_states|camera|scan"

# 2. 查看电池 PMU 单帧快照（只读操作，零风险）
ros2 topic echo /robot/pmu_state --once

# 3. 核验关节状态发布频率与时间戳
ros2 topic hz /joint_states --window 50`,
        },
        callout: '原则：在未取得教师真机控制授权前，学员仅允许执行 topic list / echo / hz 等只读诊断命令。',
        speakerNotes: '在投影屏幕上现场演示灵犀 X2 的只读状态查询，让零基础学员直观看到真实传感报文。',
      },
      {
        id: 'fm01-s6',
        slideNumber: 6,
        layout: 'lab',
        kicker: '本单元真实场景实验',
        title: '2 项配套实操任务与课堂验收标准',
        bullets: [
          '实验 1.1｜多形态本体现场结构辨识：在设备运维区依次指认四足、轮式双臂、人形与机械臂的相机、雷达、关节与计算单元位置，完成《本体形态对比卡》。',
          '实验 1.2｜灵犀 X2 指令到动作链路追踪：读取灵犀 X2 相机/IMU/PMU 只读状态，观察教师触发预设“挥手”动作前后的模式迁移与回执日志。',
          '课堂验收门槛：能独立指认四类本体及至少三种核心传感器，并用工程语言复述一个真实巡检或抓取任务的数据与动作流。',
        ],
        speakerNotes: '组织学员每 2–3 人一组轮转观察，助教逐组抽查本体部件指认准确率。',
      },
    ],
    labManualMd: `# 实验手册｜单元 01：机器人认知与应用场景

> **对应课纲**：模块 A · 第 1 章（1.1–1.5）、第 2 章（2.1–2.5）  
> **实训区域**：设备运维区（维修区）  
> **建议时长**：180 分钟（含 2 项真实场景实验）

---

## 实验 1.1：四类机器人本体形态现场辨识与自由度对比实训

### 1. 实验目标
1. 现场识别人形、四足/轮足、轮式双臂与固定力控机械臂四大形态的机械结构与传感器布局。
2. 理解不同形态在通道通过性、负载能力、续航与末端交互上的工程权衡，建立场景选型直觉。

### 2. 硬件与软件准备
- **现场本体**：乐聚 Roban2-D、云深处 山猫 M20S、乐聚 Kuavo 5-W、智元 灵犀 X2、优必选 Walker C1、睿尔曼机械臂结构图册/样件。
- **教学工具**：教学工作站、厂家结构框图与十大区域场景案例视频。

### 3. 上机前安全核查
- [ ] 确认所有待观察整机处于**断电或安全急停锁止状态**，禁止徒手强行掰动带抱闸关节。
- [ ] 站立于黄色安全观察线外侧，禁止踩踏或弯折地面电源/通信线束。
- [ ] 拍照留存结构特征时仅限教学用途，遵守基地数据留存规范。

### 4. 操作步骤
1. **整机外观巡检**：依次观察山猫 M20S（轮足/四足）、Kuavo 5-W（轮式双臂）、灵犀 X2（轻量双足）与机械臂样件，标注各机型的移动底盘/足端结构。
2. **核心传感器定位**：在每台机型上指出 **RGB-D 深度相机、激光雷达（LiDAR）、惯性测量单元（IMU）所在舱位、计算主机舱及急停按钮位置**。
3. **场景映射填表**：结合基地十大区域（如地下管廊、能源电力、智能制造、迎宾导览），完成下表：

| 本体形态 | 代表型号 | 移动方式 | 典型末端/载荷 | 推荐适配实训区 |
| :--- | :--- | :--- | :--- | :--- |
| 轮足 / 四足 | 山猫 M20S | 轮足复合/四足步态 | 激光雷达 + 单臂/云台 | 城市服务（管廊） |
| 轮式双臂 | Kuavo 5-W / 精灵 G2 | 差速/全向轮底盘 | 升降腰 + 双臂夹爪 | 能源电力 / 物流 / 制造 |
| 双足人形 | 灵犀 X2 / Walker S2 | 双足拟人步态 | 双臂 + 灵巧手 + 麦阵 | 迎宾导览 / 数采 / 制造 |
| 固定机械臂 | 睿尔曼力控臂 | 固定台架 | 腕部 D435 + 电动夹爪 | 部署实训区桌面工位 |

### 5. 验收标准
- 能无提示准确指认四类本体及三种以上传感器。
- 提交完整的《多形态本体结构与场景匹配卡》，无明显技术参数混淆。

---

## 实验 1.2：灵犀 X2 指令到动作全链路只读状态追踪实验

### 1. 实验目标
验证从“用户指令输入”到“机器人传感器状态反馈与动作回执”的具身闭环数据流。

### 2. 硬件与软件准备
- **目标设备**：智元 灵犀 X2 旗舰焕新版（由教师或助教完成上电与安全围栏核查）。
- **软件环境**：Ubuntu 22.04.5 + ROS 2 Humble + 厂家只读诊断工具。

### 3. 操作步骤
1. 在教学工作站终端中确认网络连通，并列出当前只读状态话题：
\`\`\`bash
ping -c 3 192.168.10.20
ros2 topic list | grep -E "pmu|imu|joint|action"
\`\`\`
2. 订阅电源管理单元（PMU）与姿态传感器数据，记录当前电量百分比、电池电压与 IMU 静止重力分量：
\`\`\`bash
ros2 topic echo /robot/pmu_state --once
ros2 topic echo /imu/data --once
\`\`\`
3. 观察教师通过授权控制台下发预设“挥手致意”动作指令，同步记录终端中“当前模式 → 执行中 → 动作完成回执”的状态变化时间戳。
4. 导出离线闭环样本日志，画出本次任务的 **感知 → 决策 → 控制 → 执行** 四段时序图。

### 4. 交付物与验收判据
- [ ] 提交含电量、电压、IMU 采样帧的只读体检截图。
- [ ] 提交“挥手”动作执行回执日志与四段闭环时序说明。
`,
    operationManualMd: `# 操作手册｜单元 01：设备运维区多形态本体认知 SOP

## 1. 适用范围与权限边界
本手册适用于基础班学员在**设备运维区（维修区）**开展机器人本体形态辨识、传感器位置核查与只读状态演示。
- **学员权限等级**：\`Level-0（只读观察）\` — 仅允许在断电状态下观察外露结构，以及在授权教学工作站运行只读查询工具。
- **严禁操作**：禁止私自按动上电开关、插拔动力电池、松动结构紧固件或发送任何运动控制指令。

## 2. 开课前现场准备清单（SOP）
1. **围栏与净空检查**：核实展示区活动半径 ≥ 2.0m 净空，地面无油污、积水及散落线缆。
2. **急停位置双确认**：所有学员入场后第一时间定位并口头复述每台演示样机的物理急停蘑菇头位置及无线遥控急停键位。
3. **只读网络隔离**：确认教学工作站接入只读演示子网（VLAN），配置 \`ROS_DOMAIN_ID\` 与教师端一致。

## 3. 标准只读状态核查流程
\`\`\`bash
# Step 1: 加载 ROS 2 Humble 基础环境
source /opt/ros/humble/setup.bash
export ROS_DOMAIN_ID=11

# Step 2: 核验节点在线状态（只读）
ros2 node list

# Step 3: 导出本机软件与传感快照至实训证据目录
mkdir -p ~/evidence/unit01
ros2 topic list > ~/evidence/unit01/topics.txt
ros2 topic echo /robot/pmu_state --once > ~/evidence/unit01/pmu_snapshot.txt
\`\`\`

## 4. 异常处置与常见问题排查

| 现象描述 | 可能根因 | 标准化处置步骤 |
| :--- | :--- | :--- |
| \`ros2 topic list\` 看不到机器人话题 | 网段不一致或 \`ROS_DOMAIN_ID\` 不匹配 | 执行 \`ip a\` 核对 IP 与子网掩码，统一 \`ROS_DOMAIN_ID\` 后重试 |
| 样机状态灯呈黄色慢闪 | 电池电量低于 25% 或处于待机保护 | 立即通知助教登记电量，禁止继续执行演示动作并安排充电 |
| 遥控器失联或动作异常 | 无线干扰或操作越界 | 立即按下物理急停按钮，保持安全距离，等待监护人按手册人工复位 |

## 5. 下课设备复位与交接
- 确认只读终端已退出订阅进程，归档 \`~/evidence/unit01/\` 证据目录。
- 协助助教核对样机外置保护罩、电源适配器及示教图册归位无缺失。
`,
  },
  {
    id: 'fm-02',
    code: 'UNIT 02',
    title: '安全操作与结构认识',
    track: 'foundation',
    partOrGroup: '基础班 · 模块 A/C/H（第 3、7、10、32 章）',
    zone: '设备运维区（维修区）',
    hardware: '山猫 M20S、Roban2-D、灵犀 X2、Walker C1、Kuavo 5-W；安全围栏与授权工装',
    level: 'L1',
    slides: [
      {
        id: 'fm02-s1',
        slideNumber: 1,
        layout: 'cover',
        kicker: '基础班 1.0 · 单元 02 · 安全一票否决模块',
        title: '安全操作与结构认识',
        subtitle: '真机上电安全红线、多级急停接管复位、关节限位与整机日常维护认知',
        callout: '重要提示：本单元安全红线考核必须 100% 通过，方可获得后续真机实操准入资格',
        speakerNotes: '安全规范是全课程底线，强调后续所有实训和 50 考点考核均实行安全红线一票否决制。',
      },
      {
        id: 'fm02-s2',
        slideNumber: 2,
        layout: 'concept',
        kicker: '安全红线 · 3.1–3.3 节',
        title: '真机上电前“五必查”与三级安全防线',
        bullets: [
          '环境净空必查：确认安全围栏闭环、地面防滑无杂物、机器人最大伸展半径外留足 1.5m 撤离空间。',
          '动力电池必查：核对电池锁扣卡紧、外观无鼓包异味、PMU 电量 ≥ 30% 且电芯温度处于安全窗内。',
          '物理急停必查：上电前盲操验证物理急停键与无线遥控急停键可达，确认急停状态信号可被系统读取。',
          '权限与吊架必查：双足/人形新程序首测必须挂载安全吊架或进入受限速度模式，监护人在岗方可使能。',
          '人工复位铁律：任何急停触发后严禁远程自动恢复运行，必须现场排查根因并执行人工确认复位。',
        ],
        callout: '红线铁律：未做仿真预检、无监护人签认、或越权关闭软限位，一律终止上机。',
        speakerNotes: '逐条讲解基地《安全交接单》内容，并结合真实误操作导致的机械碰撞案例强化警示。',
      },
      {
        id: 'fm02-s3',
        slideNumber: 3,
        layout: 'table',
        kicker: '机电结构剖析 · 7.1–7.4 节',
        title: '机器人执行系统关键部件与维护认知',
        tableData: {
          headers: ['子系统', '核心硬件组件', '关注参数与风险点', '基础班操作边界'],
          rows: [
            ['机械传动链', '连杆、谐波/行星减速器、关节轴承', '关节软/硬限位、机械奇异点、夹手风险', '断电识别结构，严禁越限掰动'],
            ['电气动力链', '锂电池包、PMU、驱动器、配电线束', '过流发热、接口松脱、充放电安全规范', '只读查电量/温度，授权下规范充电'],
            ['位置反馈链', '绝对/增量编码器、霍尔限位、IMU', '零位偏置丢失会导致整机姿态畸变', '只读编码器状态，禁止修改零位参数'],
            ['模型描述层', 'URDF / Xacro 几何与碰撞体描述', '关节轴向正方向与碰撞包络是否一致', '在 RViz2 中加载校验，不改原厂锁版'],
          ],
        },
        speakerNotes: '对照 Roban2-D 和山猫 M20S 的结构图讲解电机-减速器-编码器三合一关节模组。',
      },
      {
        id: 'fm02-s4',
        slideNumber: 4,
        layout: 'architecture',
        kicker: '异常处置闭环 · 3.3 节',
        title: '失控异常时的“急停—隔离—诊断—人工复位”流程',
        flowSteps: [
          { label: '01 立即触发急停', desc: '第一时间拍下物理急停或遥控急停，同时口头警示周边人员后撤' },
          { label: '02 确认失能与稳定', desc: '确认电机掉使能或进入安全抱闸，防止双足本体倾倒二次损伤' },
          { label: '03 日志与现场排障', desc: '读取故障码与最后控制源，排除碰撞、越界或通信丢包根因' },
          { label: '04 人工确认复位', desc: '监护人核验现场净空后，按手册顺序旋起急停并切回待机模式' },
        ],
        speakerNotes: '现场邀请两名学员上台配合助教完成一次完整的模拟急停与人工复位演练。',
      },
      {
        id: 'fm02-s5',
        slideNumber: 5,
        layout: 'code',
        kicker: '结构与健康自检 · 7.5 & 32.5 节',
        title: '在 RViz2 核查 URDF 限位与读取整机健康日志',
        codeSnippet: {
          language: 'bash',
          filename: 'safety_and_urdf_check.sh',
          code: `# 1. 启动 URDF 关节状态发布器，离线检查关节旋转正方向与上下限位
ros2 launch urdf_tutorial display.launch.py model:=robots/x2_flagship.urdf

# 2. 只读查询关节温度、告警位与传感器在线状态（32.5 节例行点检）
ros2 topic echo /diagnostics --once | grep -E "level|name|temperature|voltage"

# 3. 校验软件急停状态信号反馈（true 表示已触发安全锁止）
ros2 topic echo /safety/estop_status --once`,
        },
        speakerNotes: '演示在 RViz2 拖动 Joint State Publisher GUI 滑块核对实际物理关节限位范围。',
      },
      {
        id: 'fm02-s6',
        slideNumber: 6,
        layout: 'lab',
        kicker: '本单元真实场景实验',
        title: '安全准入实操考核与结构维保点检',
        bullets: [
          '实验 2.1｜真机安全准入与多级急停演练：完成场地围栏划定、PMU 电池核查、100% 满分通过《安全红线题》，并在监护人注视下演示授权停止与规范人工复位。',
          '实验 2.2｜关节限位识别与整机日常点检：对照 Roban2-D 读取关节编码值/温度告警，在 RViz2 加载灵犀 X2 URDF 核对关节轴向与活动边界。',
          '结业签认：通过后由监护人签发《真机实训安全准入卡》，进入部署实训区开展后续编程开发。',
        ],
        speakerNotes: '强调没有拿到安全准入签认的学员，下一单元不得触碰真机。',
      },
    ],
    labManualMd: `# 实验手册｜单元 02：安全操作与结构认识

> **对应课纲**：模块 A/C/H · 第 3 章（3.1–3.5）、第 7 章（7.1–7.5）、10.1–10.2、32.1/32.5  
> **实训区域**：设备运维区（维修区）  
> **安全等级**：**必过准入考核模块**

---

## 实验 2.1：真机上电安全准入核查、围栏划定与多级急停接管演练

### 1. 实验目标
1. 熟练掌握真机上电前场地净空、电池 PMU、急停链路与权限边界检查流程。
2. 独立执行遥控受控停止、物理急停触发与规范人工复位，杜绝带故障强行复电。

### 2. 硬件准备
- 智元 灵犀 X2 旗舰焕新版、云深处 山猫 M20S、原厂无线遥控器、安全围栏与撤离标识牌。

### 3. 实验步骤
1. **安全区域布置**：划定隔离线与带急停工位，标明应急撤退方向，测量场地最小净空半径（要求 ≥ 2.0m）。
2. **开关机与电池体检**：
   - 核查电池外观无磕碰鼓包、插接锁扣到位；
   - 按厂家手册顺序开机，订阅 PMU 话题核对剩余电量（需 ≥ 30%）与电芯温度（≤ 45℃）。
3. **控制权与急停联动测试**：
   - 读取当前控制来源（遥控优先 / SDK 受控）；
   - 触发受控停止命令，核验 \`/safety/estop_status\` 返回状态变更；
   - 按手册流程执行人工确认复位并复述全部步骤。
4. **安全红线闭卷答题**：完成 10 道现场安全红线试题（须 100% 正确）。

### 4. 验收标准
- [ ] 安全检查清单逐项勾画并与现场实测一致。
- [ ] 红线题 10/10 满分，急停与人工复位操作获监护人签字确认。

---

## 实验 2.2：断电结构关节限位识别与 URDF/RViz2 拓扑对照实验

### 1. 实验目标
建立“物理机械连杆/编码器”与“数字 URDF 模型”之间的一一对应关系，掌握整机日常维护巡检项。

### 2. 操作步骤
1. **断电结构辨识**：在乐聚 Roban2-D 与山猫 M20S 断电状态下，对照厂家关节拓扑图识别髋、膝、踝/肩、肘、腕各关节名称与允许教学拆装模块范围（32.1 节）。
2. **只读诊断状态采集**：
\`\`\`bash
ros2 topic echo /joint_states --once
ros2 topic echo /diagnostics --once
\`\`\`
   记录当前关节编码值、电池电压、最高关节温度与各传感器在线标志。
3. **URDF 可视化核查**：在部署/维护工作站加载灵犀 X2 URDF 模型，使用 RViz2 核查至少 4 个关键关节的旋转轴向与软限位角度。

### 3. 交付物
- [ ] 按设备 SN 填写的《整机日常维护点检表》（含电池、温度、告警项）。
- [ ] RViz2 URDF 关节限位与坐标系截图。
`,
    operationManualMd: `# 操作手册｜单元 02：真机安全准入与急停复位 SOP

## 1. 上电前强制核查表（Pre-Flight Checklist）
1. **物理环境**：操作区内无无关人员、液体、金属碎屑及未固定线缆。
2. **保护工装**：双足人形首次联调必须挂载龙门吊架并调节保护绳冗余量（约 5–10cm）。
3. **电池与充电**：仅使用原厂匹配充电器；充电时严禁无人值守；电量低于 20% 立即停止任务并返充。
4. **急停双保险**：物理急停按钮未被遮挡；无线遥控器电量 ≥ 50% 且信号指示灯常绿。

## 2. 标准开关机顺序
- **开机顺序**：确认急停处于释放前安全状态 → 接通主电源开关 → 等待机载工控机与底层控制器自检完成（约 30–60 秒）→ 核验无故障码后进入待机态。
- **关机顺序**：切回安全趴下/支撑姿态 → 退出上层应用节点 → 解除电机使能 → 断开主电源开关 → 记录电池剩余电量并入柜登记。

## 3. 急停触发与人工复位规范
> **铁律**：任何软/硬急停触发后，系统必须禁止自动恢复运动。

1. **停机**：立即按下物理急停或遥控急停开关。
2. **排障**：检查日志确定触发原因（碰撞、越界、断链或误触）。
3. **清场**：确认机械臂/足端周边无人员与障碍物，必要时托扶双足本体。
4. **复位**：顺时针旋起物理急停按钮 → 在授权终端发送清错指令 → 经监护人确认后切回站立/待机状态。

## 4. 维保权限与数据合规
- 未经厂家授权严禁拆解核心减速器、主控板及动力电池外壳。
- 实训采集图像如包含人员面部或涉密工位标识，入库前须执行脱敏与去标识化处理。
`,
  },
  {
    id: 'fm-03',
    code: 'UNIT 03',
    title: 'Linux 与开发工具入门',
    track: 'foundation',
    partOrGroup: '基础班 · 模块 B（第 5 章、4.1 节）',
    zone: '部署实训区',
    hardware: '部署区开发工作站 + 智元 灵犀 X2（只读演示）',
    level: 'L2',
    slides: [
      {
        id: 'fm03-s1',
        slideNumber: 1,
        layout: 'cover',
        kicker: '基础班 1.0 · 单元 03 · 对应第 5 章',
        title: 'Linux 与开发工具入门',
        subtitle: '掌握 Ubuntu 22.04.5 终端操作、SSH 远程联调、Git 版本管理与机器人启动日志排查',
        callout: '授课区域：部署实训区 · 系统基线：Ubuntu 22.04.5 LTS / Git 2.34+ / Python 3.10',
        speakerNotes: '从本单元开始进入部署实训区。针对零基础学员，重在让学员不怕命令行，掌握高频 15 个机器人开发必备命令。',
      },
      {
        id: 'fm03-s2',
        slideNumber: 2,
        layout: 'concept',
        kicker: '为什么机器人开发离不开 Linux · 5.1 节',
        title: 'Ubuntu 22.04.5 LTS 与机器人工程目录规范',
        bullets: [
          '统一教学基线：部署区工作站全部锁定 Ubuntu 22.04.5 LTS + ROS 2 Humble，杜绝“我电脑能跑你电脑报错”。',
          '高效终端思维：绝大多数机器人机载端无显示器，必须通过命令行（Bash）完成配置编辑、服务启停与日志查看。',
          '标准工程目录：约定 ~/robot_ws/src 存放源码、~/robot_ws/config 存放参数、~/evidence 存放实验验收证据。',
          '环境变量意识：理解 ~/.bashrc、PATH 与 source /opt/ros/humble/setup.bash 对程序运行的影响。',
        ],
        speakerNotes: '提醒学员严格区分大小写与相对/绝对路径，避免在路径中使用中文或空格。',
      },
      {
        id: 'fm03-s3',
        slideNumber: 3,
        layout: 'table',
        kicker: '高频指令速查 · 5.1–5.5 节',
        title: '机器人开发工程师必备 Linux 核心命令矩阵',
        tableData: {
          headers: ['任务场景', '核心命令示例', '工程用途说明'],
          rows: [
            ['目录与文件管理', 'pwd / ls -la / cd / cp -r / mkdir -p', '进入实验目录、复制模板配置、建立证据文件夹'],
            ['网络与远程联调', 'ip a / ping / ssh / scp', '核查本机与机器人 IP 网段、远程登录、回传日志'],
            ['环境与进程检查', 'which python3 / env | grep ROS / ps aux', '确认虚拟环境激活状态、排查残留占用进程'],
            ['日志检索与诊断', 'tail -f / grep -rn "ERROR" / journalctl', '实时盯盘 SDK 启动日志，快速定位报错行'],
            ['代码版本管理', 'git status / git diff / git commit', '追踪参数修改记录，改坏时一键回退到稳定版'],
          ],
        },
        speakerNotes: '要求学员在终端跟着逐行敲一遍，熟悉 Tab 自动补全与 Ctrl+C 安全中断。',
      },
      {
        id: 'fm03-s4',
        slideNumber: 4,
        layout: 'code',
        kicker: '远程联机与环境基线导出 · 5.3 & 5.5 节',
        title: '一键核查网络、SSH 联机与导出 env.txt 快照',
        codeSnippet: {
          language: 'bash',
          filename: 'check_dev_env.sh',
          code: `#!/usr/bin/env bash
set -e
mkdir -p ~/evidence/unit03

# 1. 验证开发机与机器人教学网段连通性
ping -c 3 192.168.10.20 | tee ~/evidence/unit03/ping.log

# 2. 记录系统、Python、ROS 2 与 Git 版本基线
{
  echo "=== OS ==="; lsb_release -ds
  echo "=== PYTHON ==="; python3 --version
  echo "=== ROS ==="; printenv ROS_DISTRO ROS_DOMAIN_ID
  echo "=== GIT ==="; git --version
} > ~/evidence/unit03/env.txt

# 3. 授权只读拉取机器人状态日志（示例地址）
scp trainee@192.168.10.20:/var/log/robot_sdk/startup.log ~/evidence/unit03/`,
        },
        callout: '工程习惯：每次实验开始先导出一份 env.txt，这是后续 50 考点考核（GL04/DL04）的标配证据。',
        speakerNotes: '告诉学员以后排查环境问题时，第一时间发 env.txt 给老师或队友，效率提升十倍。',
      },
      {
        id: 'fm03-s5',
        slideNumber: 5,
        layout: 'architecture',
        kicker: '排查方法论 · 5.5 节',
        title: '机器人联调故障“四层逐级排查法”',
        flowSteps: [
          { label: 'L1 物理与供电', desc: '核查网线水晶头指示灯、Wi-Fi 频段与机器人本体开机就绪状态' },
          { label: 'L2 网络可达性', desc: 'ip a 核对同网段、ping 测试延迟与丢包、检查防火墙端口' },
          { label: 'L3 依赖与环境', desc: '检查 venv 虚拟环境、ROS_DOMAIN_ID 与厂家 SDK 锁定版本' },
          { label: 'L4 进程与日志', desc: 'grep 定位 ERROR/FATAL 首条报错，对照错误码表精准修复' },
        ],
        speakerNotes: '避免学员遇到报错就盲目重装系统，培养自底向上的工程排错思维。',
      },
      {
        id: 'fm03-s6',
        slideNumber: 6,
        layout: 'lab',
        kicker: '本单元真实场景实验',
        title: 'Linux 环境搭建与故障排查实操任务',
        bullets: [
          '实验 3.1｜开发机工作区与 SSH 授权联机核验：独立完成目录创建、配置复制、连接授权只读设备（或本地模拟容器）并导出 env.txt。',
          '实验 3.2｜Git 示例工程与启动日志排障：克隆教学示例库，修改配置文件后提交版本记录，并从教师提供的故障日志中定位 2 处根因。',
          '课堂验收：独立进入实验目录、成功运行预置示例并准确找到输出结果与诊断日志。',
        ],
        speakerNotes: '巡视检查每位学员的终端命令熟练度，确保后续 Python 与 ROS 2 课程顺利推进。',
      },
    ],
    labManualMd: `# 实验手册｜单元 03：Linux 与开发工具入门

> **对应课纲**：模块 B · 第 5 章（5.1–5.5）、4.1 节  
> **实训区域**：部署实训区  
> **软件基线**：Ubuntu 22.04.5 LTS · Python 3.10 · Git 2.34+ · SSH

---

## 实验 3.1：Ubuntu 22.04 工作区搭建与灵犀 X2 授权 SSH 联机核验

### 1. 实验目标
1. 熟练使用 Linux 终端完成目录组织、配置文件编辑与环境变量核查。
2. 掌握开发工作站与机器人机载端的网络连通测试、SSH 授权登录及 SCP 日志回传。

### 2. 操作步骤
1. 打开终端，创建本小组标准实验工作区与证据目录：
\`\`\`bash
mkdir -p ~/robot_ws/unit03 ~/evidence/unit03
cd ~/robot_ws/unit03
cp -r /opt/course_samples/unit03_starter/* ./
ls -la
\`\`\`
2. 核对本机网卡 IP 地址与机器人教学网段是否处于同一子网，测试连通性：
\`\`\`bash
ip -br a
ping -c 4 192.168.10.20
\`\`\`
3. 使用教师分配的只读教学账户登录目标端（或本地模拟容器），查看机器人序列号与固件版本并退出：
\`\`\`bash
ssh trainee@192.168.10.20 "cat /etc/robot_release && hostname -I"
\`\`\`
4. 运行预置环境采集脚本，将输出保存为 \`~/evidence/unit03/env.txt\`。

### 3. 验收判据
- [ ] 能不借助图形界面独立切换目录并运行示例脚本。
- [ ] 提交含 OS、Python、ROS 2、IP 与设备编号的 \`env.txt\`。

---

## 实验 3.2：Git 示例工程拉取与机载 SDK 启动异常日志定位实验

### 1. 实验目标
掌握 Git 基础提交流程（防改乱配置）与利用 \`grep\` / \`tail\` 快速诊断机器人启动失败日志的能力。

### 2. 操作步骤
1. 初始化或克隆教学工程，查看历史提交并创建个人实验分支：
\`\`\`bash
cd ~/robot_ws/unit03/demo_repo
git status
git checkout -b exp/unit03-config
\`\`\`
2. 修改 \`config/robot.yaml\` 中的 \`group_id\` 为本小组编号，使用 \`git diff\` 核对改动并提交：
\`\`\`bash
git add config/robot.yaml
git commit -m "chore: bind group_id for unit03"
git log -n 2 --oneline
\`\`\`
3. 诊断教师下发的故障日志 \`fault_sdk_startup.log\`，检索所有 \`ERROR\` 与 \`WARN\` 关键字：
\`\`\`bash
grep -nE "ERROR|FATAL|Timeout" fault_sdk_startup.log
\`\`\`
4. 对照《常见错误码表》，写出日志中 2 处报错的根因（如端口冲突 / 缺失环境变量）与修复命令。

### 3. 验收判据
- [ ] \`git log\` 包含清晰的个人配置提交记录。
- [ ] 准确指出 2 处故障行号、根因及验证通过的修复方案。
`,
    operationManualMd: `# 操作手册｜单元 03：部署实训区开发机 Linux/SSH 标准操作规范

## 1. 账户与目录管理规范
- 严禁以 \`root\` 账户日常编译或运行教学示例，防止生成不可写的权限文件污染工作区。
- 所有个人代码统一置于 \`~/robot_ws/\`，严禁随意修改 \`/opt/ros/\` 或 \`/opt/vendor_sdk/\` 下的冻结系统文件。

## 2. 教学网段连接配置
| 网络类型 | 推荐用途 | 典型网段配置 | 注意事项 |
| :--- | :--- | :--- | :--- |
| 有线千兆直连 | 固件核查、点云/图像高频调试、大文件 SCP | \`192.168.10.x/24\` | 优先选用有线直连，延迟稳定 < 2ms |
| 实训区 5GHz Wi-Fi | 移动巡检、远程终端监控 | 基地分配教学 VLAN | 禁止在教学网内开启大流量无关下载 |

## 3. 常用故障排查命令卡片
\`\`\`bash
# 查看串口或 USB 相机设备节点是否识别
ls -l /dev/ttyUSB* /dev/video*

# 检查是否存在占用 8080 端口的僵尸进程
ss -tulnp | grep 8080

# 动态监控 ROS / SDK 守护服务日志
journalctl -u robot-sdk.service -n 50 --no-pager
\`\`\`

## 4. 环境异常恢复
若不小心误改 \`~/.bashrc\` 导致终端报错，可执行以下恢复命令：
\`\`\`bash
cp /etc/skel/.bashrc ~/.bashrc
echo "source /opt/ros/humble/setup.bash" >> ~/.bashrc
source ~/.bashrc
\`\`\`
`,
  },
  {
    id: 'fm-04',
    code: 'UNIT 04',
    title: 'Python 基础与机器人函数',
    track: 'foundation',
    partOrGroup: '基础班 · 模块 B/C（第 4 章、8.1–8.2 节）',
    zone: '部署实训区',
    hardware: '开发工作站；预置模拟接口 / 睿尔曼力控机械臂（教师监护演示）',
    level: 'L2',
    slides: [
      {
        id: 'fm04-s1',
        slideNumber: 1,
        layout: 'cover',
        kicker: '基础班 1.0 · 单元 04 · 对应第 4 章 & 第 8 章基础',
        title: 'Python 基础与机器人函数',
        subtitle: '从阅读与修改短示例起步，掌握数据结构、日志绘图、坐标概念与封装机器人控制函数调用',
        callout: '教学策略：先读懂并改参运行预置脚本 → 理解返回值与异常处理 → 仿真验证安全点位',
        speakerNotes: '针对零编程基础学员，不讲晦涩语法糖，全部以“关节角数组、目标位姿字典、状态码判断”等机器人真实对象为例子。',
      },
      {
        id: 'fm04-s2',
        slideNumber: 2,
        layout: 'concept',
        kicker: '面向机器人的核心语法 · 4.2–4.3 节',
        title: '用 Python 数据结构表达机器人状态',
        bullets: [
          '数值与单位意识：机器人接口严格区分弧度（rad）与角度（deg）、米（m）与毫米（mm），单位错一位就会引发撞机。',
          '列表（List）与数组（NumPy）：表达 6 轴/7 轴关节角向量 [j1, j2, j3, j4, j5, j6] 与三维坐标 [x, y, z]。',
          '字典（Dict）与 JSON：表达结构化状态报文，如 {"battery": 86, "mode": "STANDBY", "estop": False}。',
          '条件与异常处理（if / try-except）：每次发送移动指令前必须校验软限位，调用失败立即触发 stop()。',
        ],
        callout: '安全编程铁律：永远不要假设 move() 一定成功，必须检查返回码并编写 finally: robot.stop()。',
        speakerNotes: '重点强调弧度与角度混淆是最常见的工程事故来源，要求学员在变量命名中带上单位后缀如 _rad、_m。',
      },
      {
        id: 'fm04-s3',
        slideNumber: 3,
        layout: 'table',
        kicker: '空间坐标基础 · 8.1–8.2 节',
        title: '机器人常用坐标系与右手定则速览',
        tableData: {
          headers: ['坐标系名称', 'ROS 标准帧名', '轴向约定（右手定则）', '典型应用场景'],
          rows: [
            ['世界 / 地图系', 'map', '全局固定参考原点，Z 轴竖直向上', '多点巡检航点规划与缺陷地图投影'],
            ['机器人基座系', 'base_link', 'X 向前、Y 向左、Z 向上（REP-103）', '底盘速度控制与机械臂基座安装参考'],
            ['相机光学系', 'camera_optical_frame', 'Z 向前（深度方向）、X 向右、Y 向下', 'RGB-D 像素点反投影计算三维坐标'],
            ['末端工具系', 'tool0 / gripper_tcp', '位于夹爪指尖中心点（TCP）', '桌面抓取目标位姿对准与放置'],
          ],
        },
        speakerNotes: '用手势现场带领学员比划 base_link 与 camera_optical_frame 的区别，为后续视觉抓取打基础。',
      },
      {
        id: 'fm04-s4',
        slideNumber: 4,
        layout: 'code',
        kicker: '封装控制示例 · 4.5 节',
        title: '安全调用 get_state() / move() / stop() 控制模板',
        codeSnippet: {
          language: 'python',
          filename: 'safe_arm_control.py',
          code: `from robot_edu_sdk import ArmClient, LimitExceededError

SAFE_Z_MIN_M = 0.08  # 桌面安全高度下限（米）
waypoints = [
    {"name": "home",   "pose": [0.30, 0.00, 0.25, 3.14, 0.0, 0.0]},
    {"name": "pick_a", "pose": [0.36, -0.10, 0.14, 3.14, 0.0, 0.0]},
]

client = ArmClient(host="127.0.0.1", sim_mode=True)
try:
    state = client.get_state()
    assert not state["estop"], "检测到急停状态，终止运行"
    for wp in waypoints:
        if wp["pose"][2] < SAFE_Z_MIN_M:
            raise LimitExceededError(f"{wp['name']} 低于安全桌面高度！")
        res = client.move(wp["pose"], speed_ratio=0.2)
        print(f"[{wp['name']}] code={res.code}, msg={res.msg}")
finally:
    client.stop()`,
        },
        speakerNotes: '逐行解释 assert、SAFE_Z_MIN_M 防撞检查和 finally 保底停止机制。',
      },
      {
        id: 'fm04-s5',
        slideNumber: 5,
        layout: 'architecture',
        kicker: '日志与数据可视化 · 4.4 节',
        title: '机器人实验数据分析标准管线',
        flowSteps: [
          { label: '01 读取日志', desc: '使用 csv/json/pandas 读取 Roban2-D 或灵犀 X2 离线关节与 IMU 记录' },
          { label: '02 校验清洗', desc: '检查时间戳单调递增、剔除 NaN 异常值、核对物理量纲' },
          { label: '03 指标统计', desc: '使用 NumPy 计算均值、极值、标准差与目标跟踪误差' },
          { label: '04 绘图留证', desc: 'Matplotlib 导出带坐标轴单位与图例的高清 PNG 验收图' },
        ],
        speakerNotes: '在机器人工程中，一张清晰的曲线图比口头描述“运行很稳”更有说服力。',
      },
      {
        id: 'fm04-s6',
        slideNumber: 6,
        layout: 'lab',
        kicker: '本单元真实场景实验',
        title: 'Python 日志分析与安全点位调用实验',
        bullets: [
          '实验 4.1｜关节与 IMU 离线日志解析及可视化：读取 Roban2-D/灵犀 X2 样本 CSV，统计 6 个关节运动极值并绘制三轴加速度变化曲线。',
          '实验 4.2｜封装函数改参调用与越界拦截实训：在预置模拟环境中修改 3 组目标点位运行 move()，并故意输入低于桌面高度的 Z 值验证异常捕获与自动 stop()。',
          '课堂验收：独立修改参数并跑通脚本，准确识别接口成功码与越界失败返回。',
        ],
        speakerNotes: '助教重点抽查学员是否修改了硬编码阈值，并验证异常分支是否真的触发了 stop()。',
      },
    ],
    labManualMd: `# 实验手册｜单元 04：Python 基础与机器人函数

> **对应课纲**：模块 B/C · 第 4 章（4.1–4.5）、8.1–8.2 节  
> **实训区域**：部署实训区  
> **软件基线**：Python 3.10 venv · NumPy · Matplotlib · 预置模拟控制库

---

## 实验 4.1：机器人关节与 IMU 离线记录解析及曲线绘制实验

### 1. 实验目标
学会使用 Python 读取带时间戳的机器人传感日志文件，完成基础统计计算并生成规范实验曲线图。

### 2. 实验步骤
1. 激活课程预置 Python 虚拟环境并复制实验样本：
\`\`\`bash
source ~/venvs/robot_py310/bin/activate
mkdir -p ~/robot_ws/unit04 && cd ~/robot_ws/unit04
cp /opt/course_samples/unit04/joint_imu_sample.csv ./
\`\`\`
2. 编写 \`analyze_log.py\` 读取 \`joint_imu_sample.csv\`：
   - 提取时间列 \`timestamp_s\`、关节角 \`j1_rad\`–\`j6_rad\` 与 \`imu_az_mps2\`；
   - 计算每个关节的最小值、最大值与峰值变化速率；
   - 使用 Matplotlib 绘制双子图（关节角曲线 + Z 轴加速度曲线），标注图例与单位，保存至 \`~/evidence/unit04/imu_joint_plot.png\`。

### 3. 验收标准
- [ ] 脚本零报错运行，终端打印完整极值统计表。
- [ ] 输出图片包含清晰标题、坐标轴单位（s / rad / m/s²）与图例。

---

## 实验 4.2：Python 封装函数调用与安全限位异常捕获实训

### 1. 实验目标
掌握已封装机器人控制接口 \`get_state()\`、\`move()\`、\`stop()\` 的调用方法与安全边界校验逻辑。

### 2. 实验步骤
1. 启动本地机械臂模拟服务端：
\`\`\`bash
python3 /opt/course_samples/unit04/mock_arm_server.py --port 9001
\`\`\`
2. 打开预置模板 \`safe_arm_control.py\`，修改 \`waypoints\` 列表中的 3 个安全点位（速度倍率限制 ≤ 0.25），运行程序并记录返回状态码。
3. 新增第 4 个测试点位，将其高度 \`z\` 设为 \`0.02\`（低于安全桌面高度 \`0.08m\`），重新运行并观察异常拦截信息与 \`finally\` 块中 \`stop()\` 的执行日志。
4. 观摩教师在睿尔曼力控臂台架上运行相同接口逻辑的受控演示。

### 3. 验收标准
- [ ] 3 个合法点位全部返回 \`code=0 (SUCCESS)\`。
- [ ] 越界点位被前置逻辑拦截，未向下层发出危险指令且自动调用 \`stop()\`。
`,
    operationManualMd: `# 操作手册｜单元 04：Python 虚拟环境与机械臂模拟接口使用 SOP

## 1. Python 虚拟环境隔离规范
部署区已按课程模块配置独立虚拟环境，避免不同算法依赖相互冲突：
\`\`\`bash
# 激活基础班 Python 3.10 环境
source ~/venvs/robot_py310/bin/activate

# 确认当前解释器路径与锁定依赖版本
which python3
pip list | grep -E "numpy|matplotlib|opencv"
\`\`\`
> **禁止行为**：请勿在教学公共镜像中执行 \`pip install --upgrade\` 覆盖锁定依赖。

## 2. 模拟接口与真机接口切换规则
- **默认模式**：\`ArmClient(host="127.0.0.1", sim_mode=True)\`，在工作站本地安全演练。
- **真机演示模式**：仅由教师输入授权密钥后切换至台架 IP，并将速度上限锁定在 **20%** 以内。

## 3. 常见报错速查
- \`ModuleNotFoundError: No module named 'numpy'\` → 未激活 \`robot_py310\` 虚拟环境，执行 \`source\` 命令即可。
- \`ConnectionRefusedError: [Errno 111]\` → 模拟服务端未启动，检查 \`mock_arm_server.py\` 终端窗口是否在线。
- \`LimitExceededError\` → 目标坐标超出安全工作包络，核对单位是否为**米（m）**与**弧度（rad）**。
`,
  },
  {
    id: 'fm-05',
    code: 'UNIT 05',
    title: 'ROS 2 与 SDK 功能调用',
    track: 'foundation',
    partOrGroup: '基础班 · 模块 B/D（第 6、11 章）',
    zone: '部署实训区',
    hardware: '智元 灵犀 X2（旗舰焕新版）、乐聚 Roban2-D 或厂家已验证本体',
    level: 'L3',
    slides: [
      {
        id: 'fm05-s1',
        slideNumber: 1,
        layout: 'cover',
        kicker: '基础班 1.0 · 单元 05 · 对应第 6 & 11 章',
        title: 'ROS 2 与 SDK 功能调用',
        subtitle: '掌握 ROS 2 话题/服务/动作三大通信范式、rosbag2 录包回放与厂商 SDK 跨平台统一调用',
        callout: '核心里程碑：打通开发工作站到真实机器人本体的双向控制与状态回执链路',
        speakerNotes: '本单元是从“编程工具”跨入“真实机器人控制（L3）”的关键转折点。',
      },
      {
        id: 'fm05-s2',
        slideNumber: 2,
        layout: 'table',
        kicker: 'ROS 2 通信机制 · 6.2 节',
        title: 'Topic、Service 与 Action 三大通信范式对比',
        tableData: {
          headers: ['通信范式', '通信模型', '典型机器人数据', '适用工程场景'],
          rows: [
            ['话题 (Topic)', '发布/订阅（异步连续流）', '图像、点云、IMU、PMU 电池、关节状态', '高频传感器数据广播与实时状态监测'],
            ['服务 (Service)', '请求/应答（同步短交互）', '切换运动模式、查询设备信息、清空故障', '瞬时生效、需要明确成功/失败回执的操作'],
            ['动作 (Action)', '目标/反馈/结果（可取消）', '多点导航、机械臂轨迹执行、预设动作序列', '耗时较长、需要进度反馈与中途取消的任务'],
          ],
        },
        speakerNotes: '用“听广播（Topic）、打电话确认（Service）、叫外卖看进度且可退单（Action）”帮零基础学员秒懂。',
      },
      {
        id: 'fm05-s3',
        slideNumber: 3,
        layout: 'architecture',
        kicker: '跨厂商适配架构 · 6.6 & 11.6 节',
        title: '厂商原生 SDK 与 ROS 2 教学统一适配层',
        flowSteps: [
          { label: '01 厂家本体与固件', desc: '灵犀 X2 / Roban2-D / 山猫 M20S / 睿尔曼力控臂各自锁定交付固件' },
          { label: '02 厂商 SDK / 桥接', desc: '隔离运行的原厂 SDK 或 ROS 2 Bridge，负责底层鉴权与协议解包' },
          { label: '03 统一教学适配接口', desc: '标准化封装 get_battery / call_preset_action / safe_stop，屏蔽厂商差异' },
          { label: '04 学员应用与监控', desc: '多小组通过独立命名空间（/group_01）安全并发调试并留存回执' },
        ],
        callout: '工程价值：学会统一适配层设计后，换一台新品牌机器人只需替换驱动适配器，上层业务逻辑零重写。',
        speakerNotes: '结合 11.6 节，演示同一段教学调用代码如何分别驱动灵犀 X2 和 Roban2-D。',
      },
      {
        id: 'fm05-s4',
        slideNumber: 4,
        layout: 'code',
        kicker: 'ROS 2 节点调用示例 · 6.2 & 11.4 节',
        title: '订阅电池状态并安全调用预设动作服务',
        codeSnippet: {
          language: 'python',
          filename: 'ros2_status_and_action.py',
          code: `import rclpy
from rclpy.node import Node
from std_msgs.msg import Float32
from robot_interfaces.srv import TriggerPreset

class EduClientNode(Node):
    def __init__(self):
        super().__init__('edu_client_node')
        self.battery = None
        self.create_subscription(Float32, '/robot/pmu/soc', self._on_soc, 10)
        self.cli = self.create_client(TriggerPreset, '/robot/preset_action')

    def _on_soc(self, msg):
        self.battery = msg.data

    def call_wave_safely(self, timeout_s=3.0):
        if self.battery is None or self.battery < 25.0:
            self.get_logger().error('电量不足或未就绪，拒绝发送动作！')
            return
        if not self.cli.wait_for_service(timeout_sec=timeout_s):
            self.get_logger().error('服务超时，触发保护退出')
            return
        req = TriggerPreset.Request(action_name='wave_hello', speed=0.5)
        future = self.cli.call_async(req)
        rclpy.spin_until_future_complete(self, future, timeout_sec=5.0)
        self.get_logger().info(f'动作回执: {future.result()}')`,
        },
        speakerNotes: '着重讲解 wait_for_service 超时保护和电量前置校验，防止盲发指令。',
      },
      {
        id: 'fm05-s5',
        slideNumber: 5,
        layout: 'concept',
        kicker: '数据留证与故障保护 · 6.5 & 11.5 节',
        title: 'rosbag2 录包回放与断链超时保护',
        bullets: [
          '为什么必须录包：真机现场转瞬即逝，rosbag2 可原样记录带时间戳的传感器与指令流，便于离线复现排障。',
          '多组命名空间隔离：教学场内多组同时运行时，必须指定独立 ROS_DOMAIN_ID 或 namespace 避免误控邻组设备。',
          '超时与断链处置：控制端须维持心跳检测，一旦超过阈值（如 500ms）无响应，本体自动切入安全悬停/停止态。',
        ],
        speakerNotes: '演示 ros2 bag record 与 ros2 bag play 的基本命令，强调回放时检查 --clock 参数。',
      },
      {
        id: 'fm05-s6',
        slideNumber: 6,
        layout: 'lab',
        kicker: '本单元真实场景实验',
        title: 'ROS 2 双向通信与超时保护实训',
        bullets: [
          '实验 5.1｜电池/关节话题订阅与预设动作调用：在指定命名空间内编译运行节点，完成真实电池状态读取与预设“致意”动作调用，保存回执日志。',
          '实验 5.2｜rosbag2 录包回放与模拟断链停止：录制 15 秒传感器与关节话题包并离线在 RViz2 回放；在授权环境下模拟指令超时验证安全停机。',
          '课堂验收：提交完整动作回执、可回放的 rosbag2 目录及超时停机验证记录。',
        ],
        speakerNotes: '真机调用环节必须由助教在旁手持遥控器监护，逐组轮流上机执行。',
      },
    ],
    labManualMd: `# 实验手册｜单元 05：ROS 2 与 SDK 功能调用

> **对应课纲**：模块 B/D · 第 6 章（6.1–6.6）、第 11 章（11.1–11.6）  
> **实训区域**：部署实训区  
> **目标硬件**：智元 灵犀 X2（旗舰焕新版）/ 乐聚 Roban2-D / 睿尔曼力控机械臂

---

## 实验 5.1：ROS 2 电池/关节话题订阅与预设动作服务调用实验

### 1. 实验目标
1. 熟练运用 \`colcon build\` 编译 ROS 2 Python 功能包并通过 Launch 文件带命名空间启动。
2. 完成一次真实机器人的状态订阅与预设安全动作服务调用，留存完整结构化回执。

### 2. 操作步骤
1. 进入工作空间并构建教学示例包：
\`\`\`bash
source /opt/ros/humble/setup.bash
cd ~/robot_ws
colcon build --packages-select edu_ros2_bridge
source install/setup.bash
\`\`\`
2. 核对本组 \`ROS_DOMAIN_ID\`，启动节点查看电池与关节状态：
\`\`\`bash
export ROS_DOMAIN_ID=21
ros2 launch edu_ros2_bridge status_monitor.launch.py ns:=group01
\`\`\`
3. 经助教确认安全围栏净空后，运行预设动作调用脚本：
\`\`\`bash
ros2 run edu_ros2_bridge call_preset --action wave_hello --timeout 3.0
\`\`\`
4. 将终端输出的请求参数、执行状态码与耗时重定向保存至 \`~/evidence/unit05/action_receipt.log\`。

### 3. 验收标准
- [ ] 电池电量、关节状态读数与机身显示一致。
- [ ] 动作回执包含明确的 \`status=SUCCEEDED\` 及完整时间戳。

---

## 实验 5.2：rosbag2 多传感器录包回放与超时断链安全停止测试

### 1. 实验目标
掌握现场运行数据录制回放技能，验证控制链路异常超时后的停机保护语义。

### 2. 操作步骤
1. 录制包含 \`/tf\`、\`/joint_states\` 与 \`/robot/pmu/soc\` 的 15 秒数据包：
\`\`\`bash
mkdir -p ~/evidence/unit05/bags
ros2 bag record -o ~/evidence/unit05/bags/run01 /tf /tf_static /joint_states /robot/pmu/soc
\`\`\`
2. 断开真机连接后，在本地回放并在 RViz2 中确认机器人模型与 TF 正常驱动：
\`\`\`bash
ros2 bag info ~/evidence/unit05/bags/run01
ros2 bag play ~/evidence/unit05/bags/run01 --loop
\`\`\`
3. 在模拟或受控台架上运行 \`timeout_estop_test.py\`，人为暂停心跳发布 1 秒，记录系统触发受控停止的时间差与停机状态码，并按流程人工复位。

### 3. 验收标准
- [ ] \`ros2 bag info\` 显示消息帧数完整无空包，RViz2 离线回放流畅。
- [ ] 超时发生后无后续动作下发，记录清晰的停机日志与人工复位核验记录。
`,
    operationManualMd: `# 操作手册｜单元 05：ROS 2 多组隔离与厂商 SDK 联调 SOP

## 1. 多小组并发联调隔离规范
部署区多组共享局域网与实训样机，为防止 DDS 话题串扰，严格执行以下配置：
- 仅允许**当前轮次授权小组**将 \`ROS_DOMAIN_ID\` 切换至真机所在域（由教师现场公布）。
- 其余等待小组须在本地仿真域（\`ROS_DOMAIN_ID = 100 + 组号\`）下完成编译与预检。
- 如出现跨主机无法发现话题，检查 \`RMW_IMPLEMENTATION\`（默认 \`rmw_fastrtps_cpp\`）与网卡多播路由。

## 2. 厂商 SDK 版本冻结策略
- 灵犀 X2、Roban2-D、睿尔曼力控臂各自使用独立启动脚本（如 \`source /opt/sdk/x2/env.sh\`），严禁在同一终端内混源多个厂商 SDK 环境变量。

## 3. 常见问题速查表
| 故障现象 | 排查命令 | 解决方法 |
| :--- | :--- | :--- |
| Service 调用一直阻塞 | \`ros2 service list\` | 核对服务名命名空间前缀，务必设置 \`timeout_sec\` |
| \`ros2 bag play\` 时 RViz2 报 TF 过期 | \`ros2 param get /rviz use_sim_time\` | 回放加 \`--clock\` 且 RViz2 开启 \`use_sim_time:=true\` |
| 断链后机器无法再次响应 | 查询急停/故障码接口 | 严禁反复重发运动指令，先排查网络再执行人工复位 |
`,
  },
  {
    id: 'fm-06',
    code: 'UNIT 06',
    title: '运动控制、动作组合与基础仿真',
    track: 'foundation',
    partOrGroup: '基础班 · 模块 C/D/E（第 9、12、19 章）',
    zone: '部署实训区',
    hardware: '云深处 山猫 M20S、智元 灵犀 X2 或 Walker C1；仿真工作站',
    level: 'L3',
    slides: [
      {
        id: 'fm06-s1',
        slideNumber: 1,
        layout: 'cover',
        kicker: '基础班 1.0 · 单元 06 · 落实“80% 仿真 + 20% 真机”铁律',
        title: '运动控制、动作组合与基础仿真',
        subtitle: '在 Gazebo Fortress 完成速度控制、PID 调参、动作编排预演，并在受控真机验证虚实差异',
        callout: '核心原则：任何未在仿真中 100% 跑通且验证停止逻辑的程序，禁止部署到真实本体',
        speakerNotes: '这是学员第一次亲手让机器人完成连续路线行走和动作组合，重点强调先仿真后真机的工程纪律。',
      },
      {
        id: 'fm06-s2',
        slideNumber: 2,
        layout: 'concept',
        kicker: '控制理论与安全限速 · 9.1–9.3 节',
        title: '反馈控制、PID 参数与动作平滑约束',
        bullets: [
          '开环 vs 闭环：仅靠定时发送速度指令极易受地面打滑影响；必须结合里程计/编码器反馈实时纠偏。',
          'PID 三项直观理解：P（比例）决定响应快慢，I（积分）消除稳态静差，D（微分）抑制超调震荡。',
          '速度与加速度约束：阶跃式速度指令会冲击减速器并引发双足失稳，须进行梯形或 S 型速度插值平滑。',
          '教学限速红线：基础班真机前进线速度严格限定 ≤ 0.35 m/s，角速度 ≤ 0.5 rad/s。',
        ],
        speakerNotes: '用直观的“开车踩油门接近红绿灯停止线”比喻讲解 P、I、D 各自作用。',
      },
      {
        id: 'fm06-s3',
        slideNumber: 3,
        layout: 'architecture',
        kicker: '虚实闭环流程 · 19.1–19.6 节',
        title: '从 Gazebo 仿真预演到受控真机复现',
        flowSteps: [
          { label: '01 加载数字场景', desc: '启动 Gazebo Fortress 世界与 Xacro/URDF 模型，校验碰撞体与摩擦参数' },
          { label: '02 仿真调试编排', desc: '调整速度/转向参数并拼接 2–3 个动作序列，验证主动停止与边界约束' },
          { label: '03 教师审批放行', desc: '导出仿真轨迹与停止日志，经教师核验无越界风险后批准真机窗口' },
          { label: '04 真机复现与对照', desc: '在安全跑道受控运行相同指令，量化比对仿真与实机的位移/耗时差异' },
        ],
        speakerNotes: '明确告知学员仿真与真机一定存在差异（打滑、电池压降、延迟），学会量化记录差异正是核心能力。',
      },
      {
        id: 'fm06-s4',
        slideNumber: 4,
        layout: 'code',
        kicker: 'Gazebo 启动与动作编排 · 12.4 & 19.4 节',
        title: '启动仿真世界并执行三步安全动作序列',
        codeSnippet: {
          language: 'bash',
          filename: 'sim_launch_and_sequence.sh',
          code: `# 终端 1：加载部署区 Gazebo Fortress 仿真场景与山猫 M20S 模型
source /opt/ros/humble/setup.bash
export IGN_GAZEBO_RESOURCE_PATH="$PWD/models:$IGN_GAZEBO_RESOURCE_PATH"
ign gazebo -r worlds/deploy_arena.sdf

# 终端 2：展开 Xacro 并插入机器人，建立 ROS-Gazebo 桥接
ros2 run xacro xacro robots/m20s.urdf.xacro > /tmp/m20s.urdf
ros2 run ros_gz_sim create -world arena -name trainee_m20s -file /tmp/m20s.urdf

# 终端 3：运行 3 步受控动作编排（前进 1.5m -> 左转 90° -> 停稳致意）
ros2 run edu_motion_seq run_sequence --config config/seq_3steps.yaml --max-vel 0.30`,
        },
        speakerNotes: '这段启动命令与管廊/电力 50 考点手册完全同构，基础班就先打好标准习惯。',
      },
      {
        id: 'fm06-s5',
        slideNumber: 5,
        layout: 'table',
        kicker: '虚实差异诊断 · 19.6 节',
        title: '仿真与真机对比验收指标表',
        tableData: {
          headers: ['评测项', '仿真记录值（示例）', '真机实测值（示例）', '差异归因与工程对策'],
          rows: [
            ['直线 1.5m 落点误差', '±0.02 m', '±0.08 m', '地面摩擦与轮足轻微滑移 → 引入里程计闭环修正'],
            ['90° 原地转向偏差', '±1.2°', '±4.5°', 'IMU 航向漂移与步态侧滑 → 融合陀螺仪闭环控制'],
            ['停止指令响应延迟', '40 ms', '110 ms', '无线链路与底盘惯性 → 预留制动安全余量 ≥ 0.25m'],
          ],
        },
        speakerNotes: '让学员记录真实测量数值填入自己的 sim_real_diff.csv，切忌编造数据。',
      },
      {
        id: 'fm06-s6',
        slideNumber: 6,
        layout: 'lab',
        kicker: '本单元真实场景实验',
        title: '仿真调参与真机三步动作组合实训',
        bullets: [
          '实验 6.1｜Gazebo 仿真限速控制与 PID 参数调优：加载山猫 M20S/灵犀 X2 仿真模型，比较 2 组 PID 增益下的响应超调并跑通 3 步动作序列。',
          '实验 6.2｜受控真机动作组合与虚实对照：经教师审批后在安全跑道复现 3 步序列并主动停止，测量实际位移并输出虚实差异对照表。',
          '课堂验收：在规定区域内完成动作序列并主动停止，无越线、无碰撞，数据对照完整。',
        ],
        speakerNotes: '在真机跑道两端用标尺胶带贴好 0m、1.5m 刻度线，方便学员直观测量落点精度。',
      },
    ],
    labManualMd: `# 实验手册｜单元 06：运动控制、动作组合与基础仿真

> **对应课纲**：模块 C/D/E · 第 9 章（9.1–9.4）、第 12 章（12.1–12.6）、第 19 章（19.1–19.4、19.6）  
> **实训区域**：部署实训区  
> **目标硬件**：山猫 M20S / 智元 灵犀 X2 / Walker C1 + 部署区仿真工作站

---

## 实验 6.1：Gazebo Fortress 仿真限速行进与 PID 参数调优实验

### 1. 实验目标
1. 独立启动 Gazebo Fortress 仿真世界与机器人 URDF/Xacro 模型，完成 ROS 2 桥接验证。
2. 通过调整 PID 比例/微分增益观察速度跟踪响应，并编写 3 步安全动作序列。

### 2. 操作步骤
1. 在仿真工作站加载部署区跑道场景与机器人模型：
\`\`\`bash
source /opt/ros/humble/setup.bash
export IGN_GAZEBO_RESOURCE_PATH="$PWD/models:$IGN_GAZEBO_RESOURCE_PATH"
ign gazebo -r worlds/deploy_arena.sdf
\`\`\`
2. 另开终端生成模型并核查 RViz2 中 TF、里程计与激光话题正常发布。
3. 修改 \`config/pid_params.yaml\`，分别测试低阻尼（\`Kd=0.01\`）与优化阻尼（\`Kd=0.12\`）两组参数，导出速度响应曲线。
4. 编写 \`config/seq_3steps.yaml\`（例：限速 0.30 m/s 前进 1.5m → 原地左转 90° → 停止并切待机），完成仿真全流程录屏。

### 3. 验收标准
- [ ] 仿真模型加载无穿模、无缺失网格资源。
- [ ] 3 步序列完整运行并主动停止，提交 2 组 PID 响应曲线对比图。

---

## 实验 6.2：受控真机三步动作组合编排与虚实落点对比实验

### 1. 实验目标
在教师监护下完成仿真逻辑到真机的受控迁移，并量化分析 Sim-to-Real 位移与时延差距。

### 2. 安全核查
- [ ] 仿真录屏与限速配置（线速度 ≤ 0.35 m/s）已获教师签认。
- [ ] 跑道净空无障碍，物理/遥控急停在监护人手中处于就绪态。

### 3. 操作步骤
1. 将样机置于跑道起点标线处，记录初始姿态与电池电量。
2. 运行与仿真一致的动作编排脚本，观察步态切换与定点停止过程，同步录制 rosbag2。
3. 使用卷尺测量实际停靠点相对 1.5m 标线的纵向与横向误差，填入 \`sim_real_diff.csv\`。

### 4. 验收标准
- [ ] 机器人全程未越过安全跑道边界，主动停止回执正常。
- [ ] 提交仿真与真机实测位移、角度与耗时对比表及 1 条改进措施。
`,
    operationManualMd: `# 操作手册｜单元 06：Gazebo 仿真预演与真机运动控制 SOP

## 1. 仿真优先准入制度
1. 学员必须先在 Gazebo Fortress 中完成以下三项留证，方可申请真机窗口：
   - 静态模型加载正常（无初始穿模或坠落）；
   - 控制话题驱动响应正常；
   - 主动停止与超时零速度指令生效。

## 2. 真机运动参数硬限幅清单
| 参数项 | 仿真调试范围 | 基础班真机强制上限 |
| :--- | :--- | :--- |
| 前进线速度 \`vx\` | 0.0 – 0.8 m/s | **≤ 0.35 m/s** |
| 旋转角速度 \`wz\` | 0.0 – 1.0 rad/s | **≤ 0.50 rad/s** |
| 单次连续行程 | 无限制 | **≤ 3.0 m（围栏内）** |

## 3. 常见仿真与真机故障排查
- **Gazebo 黑屏或模型不显示**：检查 \`IGN_GAZEBO_RESOURCE_PATH\` 是否指向包含 \`models/\` 的资源包根目录。
- **发布 \`/cmd_vel\` 后真机不动**：核查是否处于遥控器独占模式，以及底盘是否处于站立使能状态（趴下态默认屏蔽速度指令）。
- **机器人停止后继续滑行**：检查发布端是否持续发送了非零速度，确保退出脚本时显式发布至少 5 帧零速度报文。
`,
  },
];
