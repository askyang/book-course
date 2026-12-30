import { ZoneBook } from '../types/curriculum';

export const ZONE_BOOKS_PART_1: ZoneBook[] = [
  {
    id: 'zone-01-datacapture',
    index: '01',
    zoneName: '异构本体操作实训区（数采区）',
    shortName: '数采实训区',
    englishSubtitle: 'HETEROGENEOUS TELEOPERATION & EMBODIED DATA ENGINEERING',
    bookTitle: '具身智能机器人数据采集与示范实践',
    seriesVolume: '具身智能机器人实训系列教材 · 第 01 册',
    isbnPlaceholder: 'EAI-2026-Z01-V1.0',
    accentHex: '#1D4ED8',
    coverTheme: 'cobalt',
    motifType: 'datacapture',
    targetClasses: ['基础班 1.0', '进阶策略班', '工信部数采认证班'],
    capabilityRange: 'L3 独立操作 → L4 数据工程与策略执行档',
    coreChapters: '第 20—21 章、第 29.4 节、第 35.5 节',
    summary:
      '聚焦多品牌异构人形、轮臂与无本体采集套件（UMI / Ego）的标准化遥操作示范采集、多模态时间同步、数据清洗标注及可交付数据集构建。',
    functionalOverview: {
      positioning:
        '本区域是具身智能“数据飞轮”的源头生产车间，面向基础班与进阶班学员系统培养高质量多模态示范数据的采集、清洗、标注、质检与资产化交付能力，并为部署实训区的模仿学习（BC/ACT/Diffusion Policy）与 VLA 模型微调提供标准数据底座。',
      teachingGoals: [
        '掌握跨本体遥操作设备（VR手柄、主从臂、UMI手持夹爪、Ego第一视角头戴）的连接、坐标映射标定与安全使能规范。',
        '完成头部/腕部多视角 RGB-D 图像、关节角、力矩反馈与操作者指令的毫秒级时间同步录制。',
        '独立操作基地数据平台完成异常帧筛查、任务分段标注、双人抽检审核与 HDF5/Parquet 标准化数据集交付。',
      ],
      realWorldScenarios: [
        '工业人形双臂物料分拣与装箱遥操作示范数据采集',
        '桌面柔顺装配与多物体抓放跨本体同步数据采集',
        '无本体轻量化 UMI/Ego 跨场景快速示范数据构建',
        '头/腕多视角相机与高频关节状态毫秒级时钟同步校准',
        '失败示范对照样本录制、人在环纠错与边界帧切分标注',
        '双人抽检质检清洗与 HDF5/Parquet 标准化数据集打包交付',
      ],
      softwareBaseline: [
        'Ubuntu 22.04 LTS + ROS 2 Humble 桥接环境',
        'Python 3.10 独立数据工程环境（NumPy / PyArrow / HDF5 锁定版本）',
        'UMI / Ego 及各厂商官方遥操作与采集固件包',
        '基地多模态数据底座（采集、清洗、标注、质检、版本管理）',
      ],
      workflowLoop: [
        '任务边界与采集方案设计',
        '遥操坐标标定与安全联锁检查',
        '多模态同步录制（成功+失败样本）',
        '清洗质检与双人一致性审核',
        '版本化打包与数据集说明书交付',
      ],
    },
    adaptedRobots: [
      { brand: '乐聚', model: 'Kuavo 5（大双足人形）', morphology: '全尺寸人形 + 遥操套件', role: '全身/上肢交互与双臂遥操作示范采集' },
      { brand: '优必选', model: 'Walker S2（大双足人形）', morphology: '工业级人形 + 探索者数采配置', role: '工业工位双臂多模态数采与工信部认证实训' },
      { brand: '智元', model: '精灵 G2（标准版）', morphology: '轮式双臂 + VR手柄遥操', role: '移动操作与腕部视觉同步数采实训' },
      { brand: '睿尔曼', model: 'RM65 / RM75 力控协作臂', morphology: '六轴/七轴力控桌面台架', role: '高频精密桌面抓取示教与力反馈数据采集' },
      { brand: '通用无本体套件', model: 'UMI 手持夹爪 / Ego 第一视角', morphology: '便携式无本体采集装置', role: '低成本跨形态示范采集对照与泛化数据补充' },
    ],
    toc: [
      {
        chapterNum: '第 1 章',
        title: '异构数采区定位与多模态数据底座概述',
        level: 'L1',
        sections: ['1.1 具身智能数据飞轮与质量标准', '1.2 有本体遥操与无本体（UMI/Ego）采集对照', '1.3 数采区安全红线与上机准入规范'],
        labs: ['实验 1-1：数采区工位踏勘与安全联锁核检'],
      },
      {
        chapterNum: '第 2 章',
        title: '遥操作系统连接、坐标标定与使能调试',
        level: 'L3',
        sections: ['2.1 VR 手柄与机器人末端空间映射原理', '2.2 主从零点标定与缩放比例配置', '2.3 受控停止与人工接管机制验证'],
        labs: ['实验 2-1：精灵 G2 + VR 手柄遥操配对与映射方向核验'],
      },
      {
        chapterNum: '第 3 章',
        title: '多模态传感同步与标准化示范录制',
        level: 'L3',
        sections: ['3.1 头部/腕部相机与关节状态时钟同步', '3.2 成功样本与失败对照样本的采集规范', '3.3 任务分段标记与元数据结构定义'],
        labs: ['实验 3-1：双臂抓取装箱多模态同步采集与回放验收', '实验 3-2：UMI/Ego 无本体示范采集与格式映射实验'],
      },
      {
        chapterNum: '第 4 章',
        title: '数据清洗、双人标注审核与数据集交付',
        level: 'L4',
        sections: ['4.1 丢帧、时间戳漂移与动作突变诊断', '4.2 基地数据平台任务切分与双人一致性核验', '4.3 数据脱敏、版本管理与数据说明书编写'],
        labs: ['实验 4-1：异常采集包自动化质检与清洗流水线', '实验 4-2：制作一份面向 ACT/VLA 训练的可交付任务数据集'],
      },
    ],
    theorySample: {
      chapterLabel: '理论样章 · 第 3 章',
      title: '多模态具身数据的时间同步与观测-动作对齐机制',
      learningObjectives: [
        '理解具身智能模仿学习策略对“观测（Observation）—动作（Action）”严格因果对齐的底层要求。',
        '掌握多路异构传感器（高频关节状态 100–500Hz 与低频视觉图像 30Hz）的采样重对齐方法。',
        '能够识别并量化时钟漂移、图像丢帧与控制延迟对下游 ACT/Diffusion Policy 训练造成的收敛退化。',
      ],
      sections: [
        {
          heading: '3.1 为什么“同步精度”决定策略上限',
          paragraphs: [
            '在传统计算机视觉任务中，单张静态图像即可构成独立样本；但在具身智能操作任务中，机器人策略学习的是从当前时刻 t 的多视角视觉与本体本体感受状态 o_t 映射到未来执行动作序列 a_{t:t+k} 的条件分布。若腕部相机帧率抖动或系统时钟未与底层关节控制器对齐，策略网络将会把“已经完成抓取后的图像”误关联到“夹爪尚未闭合的动作指令”，从而在真机推理阶段产生明显的抓取滞后、反复抖动甚至撞击台面。',
            '实训基地在数采区统一采用“硬件/PTP时钟基准 + 采集端统一单调时间戳（Monotonic Timestamp）”双保险架构，要求所有有效示范片段在入库前必须通过最大帧间偏移 ≤ 15ms 的质量门禁。',
          ],
          keyFormulaOrFlow: 'Observation(t) = [RGB_head(t), RGB_wrist(t), Depth(t), q_joint(t), gripper(t)]  ──▶  Align(Δt ≤ 15ms)  ──▶  Action(t+1) = [Δpose_ee, cmd_gripper]',
        },
        {
          heading: '3.2 有本体遥操与无本体（UMI / Ego）的数据格式对比',
          paragraphs: [
            '为兼顾高保真动力学闭环与大规模跨场景泛化，数采区同时配置了全尺寸人形/轮臂遥操工位与 UMI/Ego 轻量化无本体套件。学员在规划任务采集方案时，需依据目标模型与工位成本合理选型：',
          ],
          comparisonTable: {
            headers: ['采集维度', '有本体遥操（Walker S2 / Kuavo 5 / G2）', '桌面力控示教（睿尔曼力控臂）', '无本体套件（UMI / Ego）'],
            rows: [
              ['核心观测模态', '头部+双腕RGB-D、全身关节角/力矩、手部状态', '全局+腕部RGB-D、六维力/关节力矩', '鱼眼第一视角RGB、IMU、ArUco/SLAM位姿'],
              ['动力学一致性', '极高（直接包含本体运动学与执行延迟）', '极高（含接触力反馈）', '中等（需经末端位姿重映射至目标本体）'],
              ['采集效率与部署成本', '需双人协作（操作员+安全员），场景固定', '单人可高效高频录制，适合桌面精细装配', '极高，脱离昂贵本体即可在多物理场景采数'],
              ['典型下游用途', '本机端到端策略微调、工业交付任务闭环', '插拔/装配力控策略训练', '跨本体预训练基座与通用抓取泛化数据'],
            ],
          },
          engineeringNote:
            '工程规范提示：任何进入基地共享存储的数据集，必须同步留存一份失败示范（Failure Episode）并显式标注失败阶段与根因标签，为后续人在环纠错与安全边界分析提供反例基准。',
        },
      ],
      reviewQuestions: [
        '当腕部相机输出频率为 30Hz、关节状态话题频率为 200Hz 时，应采用最近邻插值还是线性插值对齐动作标签？请说明对夹爪离散开合信号的处理差异。',
        '为什么基础班数采验收明确要求“至少录制一条成功示范与一条失败示范”？失败示范在数据质检中起到什么作用？',
      ],
    },
    practicalSample: {
      chapterLabel: '实践样章 · 真实场景双实验',
      title: '双臂桌面分拣多模态遥操作采集与标准化数据集交付',
      scenarioContext:
        '模拟智能产线物料分拣工位：学员 2–3 人一组，在数采区完成遥操作系统标定、多模态同步示范录制、丢帧与漂移诊断清洗，最终输出一份可直接供训练工作站加载的标准任务数据集。',
      labs: [
        {
          id: 'LAB-Z01-01',
          title: '实验一：精灵 G2 / 睿尔曼双模态遥操作标定与标准化示范录制',
          scene: '工业零部件桌面向分类料盒精准抓取放置场景',
          duration: '90 分钟',
          hardware: '智元 精灵 G2 标准版 + 适配 VR 手柄（或睿尔曼力控臂示教台架）+ 固定料盒与测试物料',
          software: 'Ubuntu 22.04、ROS 2 Humble、厂商遥操作采集软件、基地数据上传客户端',
          objective: '完成遥操作设备配对、坐标系映射方向验证与安全急停测试，按标准分段录制 5 条成功示范与 1 条受控失败示范并导出同步数据包。',
          safetyChecks: [
            '确认工位围栏封闭，机械臂最大工作包络内无人员手臂或无关杂物。',
            '由安全员手握物理急停开关，实测一次“使能 → 受控停止 → 人工确认复位”闭环。',
            '核对遥操手柄前进/上抬方向与机器人末端坐标系一致，严禁反向映射直接上电运动。',
          ],
          steps: [
            {
              step: '步骤 1：启动遥操桥接与状态监控',
              detail: '登录数采工作站，加载 ROS 2 Humble 环境并检查头部、腕部相机与关节状态话题频率是否达标。',
              command: 'source /opt/ros/humble/setup.bash\nros2 topic hz /camera/wrist_right/color/image_raw /joint_states',
            },
            {
              step: '步骤 2：执行坐标映射标定与低速验证',
              detail: '将速度倍率限制在 30% 以内，沿 X/Y/Z 三轴分别点动 5cm，确认末端跟随方向与夹爪开合指令一一对应。',
              command: 'ros2 launch base_teleop calibrate_vr_frame.launch.py robot:=g2_std speed_scale:=0.3',
            },
            {
              step: '步骤 3：按任务编号录制成功与失败示范片段',
              detail: '围绕“接近目标 → 夹取 → 抬升转运 → 分类放置 → 回安全位”五个阶段录制数据包，并在失败对照组中记录滑落位置与帧号。',
              command: 'python3 scripts/record_episode.py --task_id sort_box_01 --operator team_a --save_dir ~/datasets/raw/',
            },
            {
              step: '步骤 4：本地回放核对观测与动作同步性',
              detail: '运行回放脚本同步展示双视角画面与关节角曲线，确认无黑帧、无时间戳倒退。',
              command: 'python3 scripts/replay_check.py --bag ~/datasets/raw/sort_box_01_ep001.h5',
            },
          ],
          deliverables: ['5 条成功 + 1 条失败原始 HDF5/rosbag2 数据包', '遥操标定核验单（含速度倍率与方向核对签字）', '双视角与关节曲线同步回放截图'],
          acceptanceCriteria: [
            '① 所有有效数据流（图像、深度、关节、指令）均可完整回放，且最大帧间同步偏差 ≤ 15ms。',
            '② 每条示范均包含任务编号、操作员 ID、起止时间戳与明确的 success/fail 标签。',
          ],
        },
        {
          id: 'LAB-Z01-02',
          title: '实验二：多模态采集包异常质检、双人分段标注与数据集版本交付',
          scene: '具身智能模型训练前的数据质检与资产化入库流程',
          duration: '90 分钟',
          hardware: '数采区数据工程工作站 + 基地共享存储服务器',
          software: 'Python 3.10 venv、PyArrow / HDF5、基地数据标注与审核平台',
          objective: '识别并清洗含丢帧/异常跳变的原始采集包，在数据平台完成动作阶段切分与双人一致性复核，输出带数据说明书（Dataset Card）的 v1.0 标准数据集。',
          safetyChecks: [
            '严格执行数据脱敏规范：检查视频画面中是否误入人员正面人脸或未授权工位标识，必要时执行局部模糊脱敏。',
            '严禁直接覆盖原始 raw 目录，所有清洗操作必须写入独立 processed 版本目录并生成 SHA-256 校验值。',
          ],
          steps: [
            {
              step: '步骤 1：运行自动化质量诊断脚本',
              detail: '扫描原始采集包中的丢帧率、关节角速度越界点与静默冗余帧，输出 JSON 质检报告。',
              command: 'python3 tools/diagnose_dataset.py --input ~/datasets/raw/ --report ~/datasets/qc_report.json',
            },
            {
              step: '步骤 2：平台任务分段标注与双人复核',
              detail: '导入基地数据平台，为每条示范标记 approach / grasp / transport / place 边界帧，由同组另一名学员抽检复核边界一致性（允许误差 ±3 帧）。',
            },
            {
              step: '步骤 3：划分训练/验证集并导出标准交付包',
              detail: '按采集轮次严格隔离训练集与验证集（禁止同一连续片段跨集切分），自动生成 split.csv、哈希清单与 Dataset Card 说明文档。',
              command: 'python3 tools/export_release.py --src ~/datasets/labeled/ --version v1.0.0 --out ~/datasets/release_v1/',
            },
          ],
          deliverables: ['qc_report.json 质量诊断报告', '双人审核一致率记录表（一致率 ≥ 95%）', 'release_v1 标准数据集包及 Dataset_Card.md'],
          acceptanceCriteria: [
            '① 能准确检出教师预埋的 2 处丢帧/不同步异常片段，并提供清洗前后统计对比。',
            '② 导出的数据集可被工作站示例读取脚本零报错加载，哈希校验表与版本元数据齐全。',
          ],
        },
      ],
    },
    assessmentAndSafety: {
      safetyRedlines: [
        '未完成安全准入测试或未经助教核验坐标映射方向，严禁激活真机遥操作使能。',
        '真机遥操期间必须实行“一操作一监护”双人制，监护人须全程可一键触达急停开关。',
        '严禁将未经脱敏或未获授权的采集数据拷贝出实训基地内网。',
      ],
      scoringDimensions: [
        { name: '安全规范与标定准入', weight: '20%', criteria: '安全红线全通过，坐标系与速度限幅核验无误（安全项一票否决）' },
        { name: '多模态同步采集质量', weight: '30%', criteria: '成功与失败示范齐全，同步误差 ≤ 15ms，无严重丢帧' },
        { name: '清洗标注与一致性审核', weight: '30%', criteria: '准确筛查异常样本，双人抽检边界一致率 ≥ 95%' },
        { name: '交付文档与复盘汇报', weight: '20%', criteria: 'Dataset Card 规范完整，哈希可复算，能清晰归因失败样本' },
      ],
      careerRoles: ['具身智能数据采集工程师', '机器人遥操作训练师', '多模态数据标注与质检审核员', '具身数据工程与工具链工程师'],
    },
    linkedCourseModuleId: 'fm-11',
  },
  {
    id: 'zone-02-deployment',
    index: '02',
    zoneName: '部署实训区',
    shortName: '部署实训区',
    englishSubtitle: 'ROS 2 DEVELOPMENT, SIMULATION & FULL-STACK DEPLOYMENT',
    bookTitle: '机器人应用开发与系统部署',
    seriesVolume: '具身智能机器人实训系列教材 · 第 02 册',
    isbnPlaceholder: 'EAI-2026-Z02-V1.0',
    accentHex: '#0F4C81',
    coverTheme: 'indigo',
    motifType: 'deployment',
    targetClasses: ['基础班 1.0（主战场）', '进阶算法与部署班', '项目实战班'],
    capabilityRange: 'L2 开发工具 → L5 本体部署与工程交付',
    coreChapters: '第 4—6、8—19、22—31、33—36 章',
    summary:
      '全基地最核心的综合开发与算法训练中枢，承载“80% 仿真迭代预热 + 20% 受控真机验证”全栈链路，打通从 Python/ROS 2 入门到视觉、导航、抓取、VLA 微调与大小脑端侧部署。',
    functionalOverview: {
      positioning:
        '部署实训区是基础班 1.0 绝大多数核心课程与进阶班 GPU 仿真训练的主战场。区域通过统一预置的 Ubuntu 22.04 / ROS 2 Humble 开发台镜像、共享 GPU 仿真集群以及多品牌已验证机器人本体，实现“同一套工程方法论适配多形态异构本体”的高效实训。',
      teachingGoals: [
        '独立使用 Linux、Git、Python 与 ROS 2 Humble 构建、编译并调试多节点通信系统与厂商 SDK 桥接。',
        '熟练调用视觉检测定位、点云 SLAM 建图、Nav2 自主导航、MoveIt 2 机械臂抓放与语音任务编排五大核心模块。',
        '在 Gazebo / MuJoCo / Isaac 仿真环境中完成策略预检，并掌握端侧模型部署、性能延迟监控与异常回退流程。',
      ],
      realWorldScenarios: [
        '多品牌机器人统一 SDK 封装与跨平台状态监控看板',
        'Gazebo/MuJoCo 仿真预演到受控真机部署的虚实对比闭环',
        'RGB-D 视觉定位、TF2 坐标变换与桌面机械臂分类抓取',
        '激光 SLAM 室内建图、Nav2 多点自主巡航与动态行人避障',
        '端侧策略模型量化推理、P95 延迟测评与大小脑频率协同',
        '弱网/超时看门狗断链保护、运行日志审计与版本一键回退',
      ],
      softwareBaseline: [
        'Ubuntu 22.04.5 LTS / ROS 2 Humble / Python 3.10 / C++17 / Git 2.34+',
        'Nav2 1.1.20 / MoveIt 2 2.5.10 / SLAM Toolbox 2.6.10 / OpenCV 4.5.4 / RViz2 / rosbag2',
        'Gazebo Fortress（基础仿真）+ MuJoCo 3.2.4 / Isaac Lab 2.2.0 + Isaac Sim 5.0.0（进阶隔离环境）',
        'ACT / Diffusion Policy / PPO / OpenVLA 独立 Conda 环境与 ONNX Runtime / TensorRT 端侧推理栈',
      ],
      workflowLoop: [
        '环境镜像校验与 SDK 连通性测试',
        '核心算法模块参数调试（离线样包）',
        'Gazebo / MuJoCo 仿真闭环预检',
        '受控真机部署、延迟评测与安全联锁',
        '系统测试报告与版本回退归档',
      ],
    },
    adaptedRobots: [
      { brand: '智元', model: '灵犀 X2（旗舰焕新版）/ 精灵 G2', morphology: '小双足人形 / 轮式双臂', role: 'ROS 2 通信、视觉感知、点云建图、语音与运行监控核心验证平台' },
      { brand: '乐聚', model: 'Roban2-D / Kuavo 5 / Kuavo 5-W', morphology: '教育双足 / 全尺寸人形 / 轮臂', role: '动作重定向、模仿学习、PPO 强化学习、VLA 微调与大小脑部署主力平台' },
      { brand: '优必选', model: 'Walker S2 / Walker C1 / Cruzr Y1', morphology: '大双足 / 小双足 / 轮式服务', role: '定位导航、多模态交互与多设备监控平台绑定实训' },
      { brand: '云深处', model: '山猫 M20S', morphology: '轮足复合四足平台', role: 'PID/MPC 仿真调参、步态切换、建图导航与多点巡检部署' },
      { brand: '睿尔曼', model: 'RM65 / RM75 力控机械臂（独立台架）', morphology: '六轴/七轴协作臂 + D435 + 电动夹爪', role: '运动学正逆解验证、手眼标定与视觉抓取分类放置实训' },
    ],
    toc: [
      {
        chapterNum: '第 1 章',
        title: 'Linux、Python 与 ROS 2 机器人工程开发底座',
        level: 'L2',
        sections: ['1.1 教学开发台镜像与 Git 工程目录组织', '1.2 Python 封装控制函数与异常处理', '1.3 ROS 2 话题、服务、动作与厂商 SDK 桥接'],
        labs: ['实验 1-1：多节点 ROS 2 电池监控与预设动作调用回执', '实验 1-2：跨平台（灵犀 X2 / Roban2-D）统一状态查询接口封装'],
      },
      {
        chapterNum: '第 2 章',
        title: '视觉感知、点云 SLAM 建图与 Nav2 自主避障',
        level: 'L3',
        sections: ['2.1 RGB-D 像素到机器人基座坐标变换（TF2）', '2.2 点云滤波与 SLAM Toolbox 建图质量检查', '2.3 Nav2 全局/局部路径规划与动态避障恢复'],
        labs: ['实验 2-1：基于 RGB-D 与 TF2 的三维目标识别定位节点开发', '实验 2-2：山猫 M20S / Cruzr Y1 走廊建图与多点自主避障巡航'],
      },
      {
        chapterNum: '第 3 章',
        title: '机械臂 MoveIt 2 规划与视觉引导抓取',
        level: 'L3',
        sections: ['3.1 关节空间与笛卡尔空间轨迹插值', '3.2 眼在手上（Eye-in-Hand）标定与抓取位姿生成', '3.3 碰撞体积约束与抓放失败安全退出'],
        labs: ['实验 3-1：睿尔曼力控臂仿真碰撞预检与指定物料分类抓取'],
      },
      {
        chapterNum: '第 4 章',
        title: '虚实对比仿真验证与端侧应用部署监控',
        level: 'L5',
        sections: ['4.1 Gazebo Fortress 仿真世界与实机轨迹对比', '4.2 端侧推理延迟 P95 测量与大小脑频率匹配', '4.3 弱网断连保护、运行看板与版本一键回退'],
        labs: ['实验 4-1：仿真与真机定速路线轨迹误差对照分析', '实验 4-2：部署并监控一个带心跳断链保护的机器人应用'],
      },
    ],
    theorySample: {
      chapterLabel: '理论样章 · 第 2 章',
      title: '从视觉像素到物理执行：机器人坐标树（TF2）与闭环控制链路',
      learningObjectives: [
        '掌握机器人多坐标系（world / map / odom / base_link / camera_optical_frame / ee_link）的层级定义与齐次变换矩阵运算。',
        '理解 ROS 2 TF2 时间缓存机制在移动操作与手眼视觉抓取中消除“观测-执行时空错位”的核心作用。',
        '能够区分开环点位下发与带超时回执、异常中断检测的工程级闭环控制架构。',
      ],
      sections: [
        {
          heading: '2.1 空间坐标变换：连接感知算法与物理执行器的桥梁',
          paragraphs: [
            '许多软件背景学员初学具身智能时，常误以为“目标检测模型框出物体像素坐标 (u, v) 就完成了抓取”。事实上，视觉模型输出的只是相机光学坐标系下的二维像素位置；只有结合对齐后的深度值 Z 与相机内参矩阵 K 反投影为相机坐标系三维点 P_cam，再沿着机器人 TF2 坐标树依次右乘外参变换矩阵 T_{base←cam}，才能得到机械臂控制器能够理解的基座标系目标位姿 P_base。',
            '在部署实训区的教学标准中，任何视觉定位节点发布的目标位姿消息，必须强制携带 header.frame_id 与精确的图像采集 header.stamp，严禁传递“无坐标系、无时间戳的裸三元组”。',
          ],
          keyFormulaOrFlow: 'P_base(t) = T_{base←ee}(t) · T_{ee←cam} · (Z(u,v) · K^{-1} · [u, v, 1]^T)',
        },
        {
          heading: '2.2 仿真优先原则：80% 仿真迭代与 20% 真机验证的工程分工',
          paragraphs: [
            '直接把未经验证的脚本送上高价值双足人形或协作机械臂，不仅面临碰撞损毁风险，更会造成 50 人大班教学的工位排队瓶颈。部署实训区严格落实“先仿真预检、后真机验证”的两段式流水线：',
          ],
          comparisonTable: {
            headers: ['验证阶段', '运行载体', '核心验证内容', '准出闸门（Gate）'],
            rows: [
              ['离线算法验证', '教学开发工作站 + 录制 rosbag2', '图像检测精度、点云滤波参数、逻辑状态机分支', '零异常崩溃，离线指标达标'],
              ['物理仿真预检', 'Gazebo Fortress / MuJoCo', 'URDF 关节限位、Nav2 避障路径、MoveIt 2 碰撞检测', '连续 3 次仿真闭环零碰撞'],
              ['受控真机验证', '限速模式真机 + 安全围栏', '虚实延迟差异、真实光照反光鲁棒性、急停与断链恢复', '完整保存日志、视频与停止回执'],
            ],
          },
          engineeringNote:
            '工程规范提示：在仿真向真机切换时，严禁直接复用未经校准的默认控制增益。必须在真机首轮试跑时将最大线速度与关节角速度钳位在教学安全上限（如 ≤ 0.3 m/s）内。',
        },
      ],
      reviewQuestions: [
        '若相机驱动节点发布的点云时间戳比系统当前时钟滞后 120ms，在机器人匀速转向时直接查询 TF latest 变换会导致什么定位误差？应如何处理？',
        '在 ROS 2 中，查询电池电量、触发一次预设挥手动作、执行持续 30 秒的多点导航任务，分别应选用 Topic、Service 还是 Action？请说明原因。',
      ],
    },
    practicalSample: {
      chapterLabel: '实践样章 · 真实场景双实验',
      title: 'ROS 2 跨平台状态控制闭环与视觉引导机械臂精准抓取',
      scenarioContext:
        '围绕机器人软件通信接口与视觉引导抓取核心能力要求，学员在部署实训区先完成 ROS 2 / SDK 状态读取与异常停止闭环，再于多轴力控臂台架上实现 RGB-D 目标定位与桌面物料分类抓放。',
      labs: [
        {
          id: 'LAB-Z02-01',
          title: '实验一：ROS 2 话题订阅、预设动作调用与超时断链保护实操',
          scene: '多品牌机器人现场部署前的最小通信与安全控制验证',
          duration: '60 分钟',
          hardware: '智元 灵犀 X2 旗舰焕新版（或乐聚 Roban2-D）+ 部署区教学开发工作站',
          software: 'Ubuntu 22.04.5、ROS 2 Humble、RViz2、rosbag2、厂商交付 SDK',
          objective: '编写并运行标准 ROS 2 节点，实现 PMU 电池与关节状态订阅、白名单预设动作（挥手）调用、返回码解析，以及模拟通信超时后的自动停止保护。',
          safetyChecks: [
            '核对工作站与机器人处于同一授权教学网段，确认 ROS_DOMAIN_ID 按小组编号隔离，避免误控邻组设备。',
            '确认机器人周围 1.5 米操作净空无障碍物，电量 ≥ 30%。',
          ],
          steps: [
            {
              step: '步骤 1：隔离命名空间并校验设备在线状态',
              detail: '设置本组专属 ROS_DOMAIN_ID，查看当前活跃节点与 PMU 电池状态话题。',
              command: 'export ROS_DOMAIN_ID=12\nros2 topic echo /pmu/battery_state --once',
            },
            {
              step: '步骤 2：调用白名单预设动作并记录回执',
              detail: '使用客户端脚本发送 wave_hand 动作请求，监听执行状态与完成时间戳。',
              command: 'ros2 service call /robot_action/preset_trigger base_interfaces/srv/TriggerAction "{action_name: \'wave_hand\', timeout_sec: 5.0}"',
            },
            {
              step: '步骤 3：注入模拟超时并验证安全停止',
              detail: '触发看门狗超时测试参数，核实节点在 500ms 内下发零速停机指令并输出标准错误码日志。',
              command: 'python3 scripts/test_watchdog_stop.py --inject-timeout-ms 600 --log-out ~/logs/lab02_watchdog.json',
            },
          ],
          deliverables: ['PMU 与关节状态订阅日志截图', '预设动作调用成功回执 JSON', '超时断链安全停机测试日志与 rosbag2 片段'],
          acceptanceCriteria: [
            '① 正确读取电池电量、电压与关节状态字段，无跨组控制串扰。',
            '② 动作调用返回明确成功回执；注入超时后机器人立即进入安全停止态，恢复需人工确认。',
          ],
        },
        {
          id: 'LAB-Z02-02',
          title: '实验二：基于 RGB-D 视觉定位的机械臂目标抓取与分类放置',
          scene: '智能工位多色/多类工件视觉识别与自动化分拣任务',
          duration: '90 分钟',
          hardware: '睿尔曼六轴/七轴力控机械臂（部署区台架）+ D435 RGB-D 相机 + 电动夹爪 + 固定物料与双料盒',
          software: 'ROS 2 Humble、MoveIt 2 2.5.10、OpenCV 4.5.4、厂商力控臂 SDK',
          objective: '加载手眼标定外参，通过深度相机计算目标物体基座标系抓取位姿，在 MoveIt 2 仿真完成无碰撞轨迹预检后，驱动真机完成两次不同类别物体的抓取与分类放置。',
          safetyChecks: [
            '实机执行前必须完成 MoveIt 2 碰撞检测，严禁规划路径穿透桌面或台架立柱。',
            '设置机械臂末端最大速度 ≤ 20%，力控碰撞保护阈值处于开启状态。',
          ],
          steps: [
            {
              step: '步骤 1：验证手眼外参 TF 树与目标三维坐标输出',
              detail: '启动 D435 驱动与预设视觉检测节点，检查检测框中心经深度反投影后转换至 base_link 的坐标误差。',
              command: 'ros2 launch rm_vision_grasp vision_pose_node.launch.py calib_file:=config/handeye_rm65.yaml',
            },
            {
              step: '步骤 2：MoveIt 2 仿真轨迹规划与碰撞预检',
              detail: '将目标抓取位姿送入 MoveIt 2，依次验证“预抓取点 → 垂直接近 → 闭合夹爪 → 安全抬升 → 分类放置”路径无碰撞且在关节限位内。',
              command: 'ros2 run rm_vision_grasp plan_and_verify --dry-run --target-class part_blue',
            },
            {
              step: '步骤 3：受控真机执行与失败复盘记录',
              detail: '经教师核验仿真结果后切换实机执行，记录两次分类抓放的节拍耗时、到位误差与夹爪闭合反馈。',
              command: 'ros2 run rm_vision_grasp execute_pick_place --speed 0.2 --log ~/logs/grasp_result.csv',
            },
          ],
          deliverables: ['handeye TF 树可视化截图', 'MoveIt 2 碰撞预检日志', 'grasp_result.csv 执行记录表与实机抓放演示视频'],
          acceptanceCriteria: [
            '① 至少完成 2 件指定物料的准确识别、抓取与分类放置，全程无桌面或限位碰撞。',
            '② 输出包含识别置信度、三维坐标、动作耗时与夹爪状态的结构化结果记录。',
          ],
        },
      ],
    },
    assessmentAndSafety: {
      safetyRedlines: [
        '未经仿真碰撞预检或未经教师现场确认，严禁将自定义运动脚本直接下发至真机。',
        '所有小组必须使用分配的独立 ROS_DOMAIN_ID，严禁在公共局域网广播未隔离控制指令。',
        '发现机械臂异常抖动、底盘越界或急停触发时，严禁强行软件重启，须先物理断能排查根因。',
      ],
      scoringDimensions: [
        { name: '安全规范与环境隔离', weight: '20%', criteria: '严格执行域隔离、限速参数与仿真预检流程' },
        { name: '开发环境与 SDK 调用', weight: '25%', criteria: 'ROS 2 节点编译运行顺畅，状态读取与异常停机规范' },
        { name: '核心模块实操与闭环', weight: '35%', criteria: '视觉定位、导航或抓取实操成功率达标且可复现' },
        { name: '虚实对比与工程文档', weight: '20%', criteria: '日志、视频、参数快照齐全，失败归因逻辑严谨' },
      ],
      careerRoles: ['ROS 2 机器人应用开发工程师', 'SLAM 与导航规划工程师', '机器人现场实施与交付工程师', '具身智能模型部署工程师'],
    },
    linkedCourseModuleId: 'fm-05',
  },
  {
    id: 'zone-03-maintenance',
    index: '03',
    zoneName: '设备运维区（维修区）',
    shortName: '设备运维区',
    englishSubtitle: 'ROBOT ANATOMY, SAFETY ACCESS, CALIBRATION & DIAGNOSTICS',
    bookTitle: '机器人装配标定与维护维修',
    seriesVolume: '具身智能机器人实训系列教材 · 第 03 册',
    isbnPlaceholder: 'EAI-2026-Z03-V1.0',
    accentHex: '#0F766E',
    coverTheme: 'teal',
    motifType: 'maintenance',
    targetClasses: ['基础班 1.0（入营首站）', '设备运维与装调认证班', '高校师资研修班'],
    capabilityRange: 'L1 安全准入与系统认知 → L5 装配标定与运维保障',
    coreChapters: '第 1—3、7、10.4、27.1、28.1、29.1、第 32 章',
    summary:
      '全基地“入营第一课”与“设备全生命周期运维中心”，覆盖人形/四足/轮式/机械臂四大形态解剖、L1 安全操作红线考核、零点与传感器标定、故障码诊断与配置备份恢复。',
    functionalOverview: {
      positioning:
        '设备运维区承担着实训基地的“安全守门员”与“工程解剖室”双重职能。所有学员入营后的首阶段安全准入与整机结构认知均在此完成，未通过本区安全红线实操考核不得进入其他区域操作真机；同时系统承接机电结构剖析、精密零点标定与全生命周期整机维保实训。',
      teachingGoals: [
        '通过实物近距离观察，系统辨识人形、四足、轮式与机械臂四大本体的自由度布局、电机减速器传动及内部布线。',
        '严格掌握上机前环境净空检查、规范开关机、动力电池充放电安全、物理/软件急停与人工复位标准流程。',
        '能够使用厂商诊断工具完成关节编码器零位核查、传感器外参标定、固件版本备份恢复及常见通信/硬件故障排查。',
      ],
      realWorldScenarios: [
        '企业机器人交付前标准上电点检（PDI）与安全准入签认',
        '断电验电挂牌、支撑防坠保护与授权模块化外壳/末端拆装',
        '机器人关节编码器零点漂移复校与软件/电气/机械三层限位核验',
        '腕部/头部相机与激光雷达更换后的外参标定及 URDF 对齐复核',
        '现场运行告警（过温、丢帧、总线掉线）四级定位与受控恢复',
        '按设备序列号（SN）执行固件升级、配置快照备份与一键回退',
      ],
      softwareBaseline: [
        'Ubuntu 22.04 / Windows 双维护工作站（按各厂商工具链指定）',
        '按设备序列号（SN）锁定的厂商诊断、标定、固件升级与配置恢复工具',
        'RViz2 + URDF/Xacro 结构可视化教学包',
        '基地数字化设备健康档案与运维工单台账',
      ],
      workflowLoop: [
        '断电机械结构与安全边界认知',
        '规范上电与 PMU/关节只读健康巡检',
        '授权模块拆装与电气连接自检',
        '零点/传感器标定与配置快照备份',
        '故障注入诊断与功能恢复验收',
      ],
    },
    adaptedRobots: [
      { brand: '乐聚', model: 'Roban2-D / Kuavo 5-W', morphology: '教育小双足 / 轮式人形', role: '模块化结构拆装规范、电源驱动布线认知、日常维护与配置恢复实训' },
      { brand: '智元', model: '灵犀 X2（维修版/旗舰版）', morphology: '小双足人形机器人', role: 'PMU 电池状态监测、急停控制权演示、常见故障码自检与恢复' },
      { brand: '优必选', model: 'Walker C1 / Cruzr Y1', morphology: '小双足 / 轮式服务平台', role: '机器人整机日常保养、关节限位观察与工信部运维类认证教学' },
      { brand: '云深处', model: '山猫 M20S', morphology: '轮足复合四足平台', role: '高扭矩关节模组、传动机构解剖与户外作业前场地安全检查' },
    ],
    toc: [
      {
        chapterNum: '第 1 章',
        title: '四大机器人形态解剖与具身闭环认知',
        level: 'L1',
        sections: ['1.1 人形、四足、轮式与机械臂自由度对比', '1.2 感知—决策—控制—执行链路实物溯源', '1.3 传感器、计算单元与执行器接口辨识'],
        labs: ['实验 1-1：四大本体实物结构指认与完整数据/动作流拆解'],
      },
      {
        chapterNum: '第 2 章',
        title: '机器人安全准入规范与应急处置（L1 强制门槛）',
        level: 'L1',
        sections: ['2.1 操作区净空划定与安全围栏检查表', '2.2 动力锂电池安全使用、存储与充电管理', '2.3 遥控接管、物理急停触发与人工安全复位'],
        labs: ['实验 2-1：规范开关机、急停触发与受控恢复全流程实操考核'],
      },
      {
        chapterNum: '第 3 章',
        title: '机电传动系统与模块化授权拆装工艺',
        level: 'L2',
        sections: ['3.1 无刷电机、谐波/行星减速器与编码器原理', '3.2 电源分配、总线拓扑与防呆接线检查', '3.3 授权外壳、传感器与末端工具规范拆装'],
        labs: ['实验 3-1：断电状态关节限位测量与电气连接导通自检'],
      },
      {
        chapterNum: '第 4 章',
        title: '零点标定、版本回退与典型故障诊断恢复',
        level: 'L5',
        sections: ['4.1 关节编码器零位偏置读取与校验', '4.2 传感器外参标定与 URDF 模型可视化对照', '4.3 故障码排查、软件配置备份与安全回退'],
        labs: ['实验 4-1：整机健康体检、配置快照导出与模拟故障码恢复验收'],
      },
    ],
    theorySample: {
      chapterLabel: '理论样章 · 第 2 章',
      title: '机器人安全工程规范与 L1 一票否决红线体系',
      learningObjectives: [
        '建立工业级机器人安全防护意识，熟记“人机隔离、能量锁定、失效安全（Fail-Safe）”三大核心原则。',
        '掌握物理急停（E-Stop）、软件受控停止（Controlled Stop）与伺服去使能（Torque-Off）的技术区别与适用场景。',
        '理解电池管理系统（BMS/PMU）核心健康参数（电芯压差、温度、SOC）的告警阈值与应急处理流程。',
      ],
      sections: [
        {
          heading: '2.1 急停不是“拔电源”：三类停止机制的工程差异',
          paragraphs: [
            '面对全尺寸人形或大扭矩四足机器人，错误地触发停止模式本身就会引发二次事故——例如在双足直立高重心姿态下直接切断关节抱闸或伺服使能，会导致整机瞬间失衡倒地摔毁。因此在运维区教学规范中，必须严格区分三个安全停止层级：',
          ],
          comparisonTable: {
            headers: ['停止层级', '触发方式', '底层执行行为', '典型适用场景与复位要求'],
            rows: [
              ['受控软停止（Level 0）', '软件指令 / 遥控器暂停键', '按规划减速度平稳停机并保持当前站立/锁位姿态', '轨迹偏离预期、测试结束；软件确认后可继续'],
              ['保护性停机（Level 1）', '安全围栏光幕 / 碰撞检测 / 看门狗超时', '立即终止上层任务规划，下发零速并锁定安全姿态', '通信中断、人员靠近作业区；排查后人工确认恢复'],
              ['紧急停止（E-Stop）', '红色蘑菇头物理急停按钮 / 无线急停器', '硬线切断驱动器动力母线，关节机械抱闸触发（人形须有保护吊绳）', '即将发生人身伤害或严重碰撞；必须现场检查并手动旋钮复位'],
            ],
          },
          engineeringNote:
            '安全红线（一票否决）：严禁在未系好防坠保护吊绳的情况下对全尺寸双足人形机器人进行未知步态测试或直接拍下硬断电急停；严禁单人独自在未开启照明或未检查急停有效性的工位上电操作真机。',
        },
        {
          heading: '2.2 上机前“五步点检法”标准闭环',
          paragraphs: [
            '实训基地将央企及头部机器人企业现场运维标准直接转化为教学标准。每位学员在开机前必须依序完成“环境—结构—能源—急停—通信”五步点检并留存签认记录，确保任何潜在隐患在通电前被拦截。',
          ],
          keyFormulaOrFlow: '① 净空与围栏检查  ──▶  ② 紧固件与线束目检  ──▶  ③ 电池电量/温度核验  ──▶  ④ 物理/无线急停实测  ──▶  ⑤ 只读诊断工具状态上线',
        },
      ],
      reviewQuestions: [
        '为什么人形机器人在测试区必须配合龙门保护吊绳使用？在拍下物理急停后，为什么规范要求“必须人工确认并分步复位”而禁止程序自动恢复？',
        '在维护工位读取到某关节温度持续高于 65°C 且编码器零位偏置异常跳变时，应按什么顺序执行停机与排查步骤？',
      ],
    },
    practicalSample: {
      chapterLabel: '实践样章 · 真实场景双实验',
      title: '多形态本体安全准入考核与整机诊断标定维护实操',
      scenarioContext:
        '围绕全基地安全入营准入规范与整机专业装调运维要求，学员在设备运维区完成真实设备上电点检、急停处置考核以及零点标定与配置备份恢复全流程操作。',
      labs: [
        {
          id: 'LAB-Z03-01',
          title: '实验一：L1 安全准入实操——环境检查、规范开关机与急停复位',
          scene: '实训基地真机操作资格准入考核工位',
          duration: '60 分钟',
          hardware: '云深处 山猫 M20S + 智元 灵犀 X2 旗舰焕新版（配物理/无线急停器与安全围栏）',
          software: '厂商只读诊断状态工具、PMU 电源监控界面',
          objective: '严格按上机前检查表完成场地净空与本体目检，完成一次标准开机、PMU 电量与状态读取、授权遥控受控停止及急停人工复位演练。',
          safetyChecks: [
            '操作前确认遥控器电量充足、所有拨杆处于中位/安全锁定档。',
            '确认助教在场监护，明确撤离路线与物理急停所在方位。',
          ],
          steps: [
            {
              step: '步骤 1：填写上机前安全检查清单',
              detail: '绕机检查四足/人形外骨骼紧固螺丝、关节线束无破损、传感器镜头清洁，并在工位图上标出净空半径与撤离通道。',
            },
            {
              step: '步骤 2：规范开机并核查 PMU 与关节只读状态',
              detail: '按厂家时序开启主电源与计算单元，使用诊断工具读取电池电压、电芯温度、IMU 姿态及全部关节在线状态。',
              command: 'ros2 run base_diag pmu_health_check --robot lx_x2 --export ~/reports/pdi_check.json',
            },
            {
              step: '步骤 3：演示控制权切换、受控停止与人工复位',
              detail: '在安全低速模式下演示遥控接管 → 受控软停 → 急停触发 → 复述排查项 → 人工确认复位的完整闭环。',
            },
          ],
          deliverables: ['签字版《机器人上机前安全检查表》', 'pdi_check.json 电源与关节自检快照', 'L1 安全红线理论与实操签认单'],
          acceptanceCriteria: [
            '① 能准确指认四大类本体形态及至少三种核心传感器（相机、雷达、IMU/编码器）的安装位置与作用。',
            '② 安全红线考核 100% 正确，规范完成急停触发与人工复位步骤（不通过则不得进入后续真机课程）。',
          ],
        },
        {
          id: 'LAB-Z03-02',
          title: '实验二：关节零点核查、配置快照备份与模拟故障诊断恢复',
          scene: '企业交付现场机器人定期巡维与故障应急恢复任务',
          duration: '90 分钟',
          hardware: '乐聚 Roban2-D / 智元 灵犀 X2 运维机 + 维护专用工作站与标定工装',
          software: '按设备 SN 锁定的厂商诊断维护软件、RViz2 + URDF 模型包',
          objective: '读取各关节编码器零位偏置并与 URDF 零位模型在 RViz2 中比对，导出设备当前配置备份，随后针对教师注入的“传感器通信断连/配置错配”故障完成日志诊断与受控恢复。',
          safetyChecks: [
            '读取与写入标定参数前必须先备份出厂原始配置文件，严禁未经维护权限账号擅自覆写关节限位。',
            '涉及外壳或传感器接线检查时必须执行断电挂牌并确认残余电荷放尽。',
          ],
          steps: [
            {
              step: '步骤 1：导出设备 SN 对应配置快照与零点基线',
              detail: '连接维护工作站，记录固件版本、SDK 版本与全关节编码器零位偏移量并归档。',
              command: 'python3 tools/maint_snapshot.py --sn ROBAN2D-001 --backup-dir ~/backups/roban2d/',
            },
            {
              step: '步骤 2：RViz2 零位姿态可视化一致性校验',
              detail: '加载官方 URDF 模型并订阅实机关节状态，目视与数值双重比对实机姿态与虚拟模型是否一致。',
              command: 'ros2 launch robot_description display_check.launch.py use_real_joint_states:=true',
            },
            {
              step: '步骤 3：排查教师注入故障并完成版本恢复复测',
              detail: '通过错误码对照表与系统启动日志定位故障传感器/端口，执行配置回滚并复跑自检确认全部指标绿灯。',
              command: 'python3 tools/maint_restore.py --sn ROBAN2D-001 --from ~/backups/roban2d/baseline.tar.gz --verify',
            },
          ],
          deliverables: ['设备基线配置快照包（含 SN 与版本清单）', '零位一致性比对截图', '《故障排查根因分析与恢复复测工单》'],
          acceptanceCriteria: [
            '① 能准确依据日志与错误码定位根因链路，并在规定时间内恢复整机自检通过。',
            '② 恢复后的配置文件哈希与基线备份一致，所有维护动作按 SN 完整登记。',
          ],
        },
      ],
    },
    assessmentAndSafety: {
      safetyRedlines: [
        'L1 安全准入考核实行一票否决制，未全对或操作违章严禁签发真机上机许可。',
        '电池充电必须在指定防爆监控充电区进行，发现鼓包、异味或温度异常立即断电上报。',
        '拆装维护必须严格限定在厂家授权可拆部件清单内，严禁违规拆解密封关节驱动器。',
      ],
      scoringDimensions: [
        { name: '安全准入与红线实操', weight: '35%', criteria: '安全试题 100% 正确，急停与人工复位流程零失误' },
        { name: '结构认知与原理剖析', weight: '20%', criteria: '准确辨识机电执行机构、传感器与数据动作闭环' },
        { name: '标定维护与备份规范', weight: '25%', criteria: '完整导出 SN 级配置快照，零位与 URDF 校验准确' },
        { name: '故障诊断与工单记录', weight: '20%', criteria: '日志定位根因清晰，恢复复测证据链完整' },
      ],
      careerRoles: ['机器人装调与测试工程师', '机器人运维与售后技术支持工程师', '机器人现场应用工程师（FAE）'],
    },
    linkedCourseModuleId: 'fm-02',
  },
  {
    id: 'zone-04-cityservice',
    index: '04',
    zoneName: '城市服务区（地下综合管廊与应急消防）',
    shortName: '城市服务区',
    englishSubtitle: 'UNDERGROUND UTILITY TUNNEL INSPECTION & EMERGENCY RESPONSE',
    bookTitle: '具身智能城市服务机器人应用',
    seriesVolume: '具身智能机器人实训系列教材 · 第 04 册',
    isbnPlaceholder: 'EAI-2026-Z04-V1.0',
    accentHex: '#B45309',
    coverTheme: 'amber',
    motifType: 'tunnel',
    targetClasses: ['管廊巡检定制班（50考点）', '精英班', '基础班场景体验'],
    capabilityRange: 'L3 场景导航操作 → L6 管廊数字孪生与运维闭环',
    coreChapters: '第 27 章、第 35.2 / 35.4 节 + 管廊 50 考点体系（GL01—GL50）',
    summary:
      '对标真实城市地下综合管廊与应急消防受控模拟场景，贯通激光扫描数字孪生重建（RTC360 + 3DGS）、裂缝/渗水/积水缺陷分割定位、四足带臂窄道导航、断电柜开闭操作与工单复巡闭环。',
    functionalOverview: {
      positioning:
        '城市服务区聚焦城市生命线（地下综合管廊与应急搜救模拟）真实业务痛点，将“激光扫描重建 → 缺陷感知模型训练 → 物理仿真验证 → 四足配臂真机联调 → 断电柜操作 → 异常工单复巡闭环”浓缩为标准化的 8 阶段 50 考点（GL01–GL50）工程实训体系。',
      teachingGoals: [
        '掌握 Leica RTC360 通道布站扫描、CloudCompare 点云去噪、Blender 网格修补与 COLMAP + 3DGS 外观重建全流程。',
        '训练并评估面向细裂缝、渗水、积水与柜门/按钮灯态的视觉分割与分类模型，结合深度与 TF 投影至廊段地图。',
        '完成云深处四足平台配睿尔曼单臂在狭窄通道、室内外光照过渡段、坡道/防火门及断电限位柜的自主巡检与操作闭环。',
      ],
      realWorldScenarios: [
        '政务与公共服务大厅人流动态避让、主动问询与多点路线引导',
        '地下综合管廊窄通道沿墙裂缝、渗水、积水与管道缺陷自动定位',
        'Leica RTC360 点云扫描与 3DGS 融合构建米制管廊数字孪生场景',
        '模拟防火门净空判定通行与断电限位实训柜抓握开门、按钮复核',
        '室内外强反光/暗光过渡段定位源切换与积水禁行区安全绕行',
        '应急告警“先探测、后接近”状态机验证与结构化工单复巡关单',
      ],
      softwareBaseline: [
        'Ubuntu 22.04 / ROS 2 Humble / Gazebo Fortress / RViz2 / Nav2 / MoveIt 2 / SLAM Toolbox',
        'Leica REGISTER 360 PLUS / CloudCompare / Blender / COLMAP / gsplat（3DGS）',
        'DeepLabV3（缺陷分割）+ ResNet18（门态/柜钮分类）+ Qwen3-VL-2B-Instruct（告警核验候选）+ Isaac ROS nvblox',
        'PyTorch 2.2.0 / torchvision 0.17.0（24GB 显存 GPU 训练节点）',
      ],
      workflowLoop: [
        'GL01–04 场景踏勘与安全交接',
        'GL05–12 激光扫描与多模态缺陷采集标注',
        'GL13–19 缺陷分割模型训练与应急状态机',
        'GL20–29 数字孪生重建与 Gazebo 物理装配',
        'GL30–50 窄道运控、机载部署、柜门操作与复巡闭环',
      ],
    },
    adaptedRobots: [
      { brand: '云深处', model: '山猫 M20S / X30pro 四足平台', morphology: '轮足/纯足巡检机器人', role: '狭窄管廊、坡道、台阶与室内外过渡段全线自主巡检主体' },
      { brand: '睿尔曼', model: 'RM65 六轴协作臂（配二指夹爪与腕部 D435）', morphology: '机载移动操作机械臂', role: '断电限位实训柜把手抓握开门、按钮按压与指示灯复核' },
      { brand: '乐聚', model: 'Kuavo 5（消防应急模拟）', morphology: '全尺寸双足人形', role: '受控消防模拟场景导航、火源识别与阀门启闭示范展示' },
      { brand: '扫描与感知基准', model: 'Leica RTC360 + 固定焦距 RGB + 热成像/气体（选配）', morphology: '高精度三维测绘与应急传感套件', role: '米制点云基准建立与应急热源/气体模拟探测' },
    ],
    toc: [
      {
        chapterNum: '第 1 章',
        title: '管廊业务场景踏勘与多模态真实采集（GL01—GL12）',
        level: 'L2',
        sections: ['1.1 直廊、转角、防火门与室内外过渡区资产编号', '1.2 RTC360 通道布站、共视标靶与遮挡补扫', '1.3 六类缺陷样本采集、双人掩膜标注与暗光测试集隔离'],
        labs: ['实验 1-1：管廊通道扫描布站与缺陷多模态同步录制'],
      },
      {
        chapterNum: '第 2 章',
        title: '管廊数字孪生重建与 Gazebo 物理仿真（GL20—GL29）',
        level: 'L4',
        sections: ['2.1 E57 点云配准、截面净宽检核与 Poisson 网格重建', '2.2 COLMAP + 3DGS 外观模型与扫描坐标相似变换对齐', '2.3 门扇铰链限位、坡道摩擦与四足配臂 URDF 装配'],
        labs: ['实验 2-1：从激光扫描到可运行 Gazebo 管廊数字孪生世界构建'],
      },
      {
        chapterNum: '第 3 章',
        title: '缺陷分割定位与应急“先探测后接近”决策（GL13—GL19）',
        level: 'L4',
        sections: ['3.1 DeepLabV3 细裂缝/渗水/积水分割与按廊段 IoU 评测', '3.2 深度投影 + TF 异常定位与低置信度侧向复拍机制', '3.3 异常巡检有限状态机与越界拒绝测试用例回放'],
        labs: ['实验 3-1：出口渗水痕迹回放分割定位与应急状态机边界测试'],
      },
      {
        chapterNum: '第 4 章',
        title: '窄道导航运控、断电柜操作与整线工单闭环（GL30—GL50）',
        level: 'L6',
        sections: ['4.1 SLAM 积水禁行区与室内外过渡段定位源切换', '4.2 断电限位柜抓握开闭与模拟按钮 I/O 复核', '4.3 雷达掉线故障排查、复巡关单与跨组独立交接'],
        labs: ['实验 4-1：狭窄管廊多点避障导航与断电柜开闭联调实操'],
      },
    ],
    theorySample: {
      chapterLabel: '理论样章 · 第 2 章',
      title: '从激光点云与 3DGS 到物理可交互管廊数字孪生',
      learningObjectives: [
        '掌握几何基准（RTC360 激光扫描）与视觉外观（COLMAP + 3DGS）双轨重建并统一至米制坐标系的工程方法。',
        '理解“视觉网格（visual.dae）”与“简化碰撞几何（collision SDF）”分离设计对 Gazebo 实时物理仿真的必要性。',
        '能够执行实测净宽、门槛高度与坡道倾角三处虚实差异量化核验，避免“好看不撞墙的假仿真”。',
      ],
      sections: [
        {
          heading: '2.1 为什么不能直接用 3DGS 高斯点云做物理碰撞仿真？',
          paragraphs: [
            '3D Gaussian Splatting（3DGS / gsplat）能够以极高的照片级逼真度复现地下管廊墙面的渗水反光、潮湿阴影与管道锈蚀纹理，极适合用于视觉感知算法的新视角合成与领导参观可视化展示；但高斯椭球本质上是辐射场外观表达，缺乏精确闭合的刚体碰撞表面与材质摩擦属性。',
            '因此，本实训基地在管廊数字孪生流程中确立了严格的“双层资产解耦规范”：以 Leica RTC360 扫描的米制 E57 点云经 CloudCompare 切片与 Blender 减面构建低面数米制碰撞体与可动铰链机构（防火门、断电柜门），再用至少三个非共线共视标靶点求解相似变换矩阵，将 3DGS 外观模型精确配准至同一世界坐标原点。',
          ],
          keyFormulaOrFlow: 'RTC360 E57 ──▶ clean.ply ──▶ visual.dae + collision SDF（米制物理层）\nRGB 多视角  ──▶ COLMAP ──▶ 3DGS PLY ──▶ 相似变换对齐（照片外观层）',
        },
        {
          heading: '2.2 管廊 50 考点（GL01—GL50）分阶段能力与分值结构',
          paragraphs: [
            '管廊实训严格以证据等级（A 纯仿真 / B 半实物 / C 真机）独立签认，总分 100 分要求各阶段达成率 ≥ 80%，且安全维度 5 个关键节点（GL03、GL18、GL32、GL40、GL44）单独归一化折算百分制须达到 ≥ 90 分：',
          ],
          comparisonTable: {
            headers: ['实训阶段', '考点编号', '满分', '核心交付物'],
            rows: [
              ['01 认知与环境准备', 'GL01–GL04', '8 分', '管廊资产编号路线图、设备卡、ROS 样包回放图'],
              ['02 真实采集与标注', 'GL05–GL12', '16 分', 'RTC360 原包、过渡段曝光序列、mask PNG 与 split.csv'],
              ['03 模型训练与决策', 'GL13–GL19', '14 分', 'DeepLabV3/ResNet18 权重、defects.geojson、应急状态机'],
              ['04 场景重建与仿真', 'GL20–GL29', '20 分', 'tunnel.e57、visual.dae、可动门 door.sdf、tunnel.sdf'],
              ['05–08 运控/部署/操作/运维', 'GL30–GL50', '42 分', '积水禁区地图、手眼标定误差表、柜门操作录像、复巡关单'],
            ],
          },
          engineeringNote:
            '教学边界提示：Qwen3-VL-2B-Instruct 等视觉语言模型在管廊场景中仅作为告警核验与巡检记录生成候选组件，必须经 JSON Schema 规则校验与人工确认，严禁直接输出机器人关节或速度控制指令。',
        },
      ],
      reviewQuestions: [
        '在 Blender 中修补管廊点云生成的三角网格时，为什么要沿通道最窄处和门洞做截面检核？误将可通行间隙补成实体会导致仿真出现什么问题？',
        '在管廊出口的室内外强反光过渡段，若某帧检测出渗水但深度相机返回无效值（NaN），系统状态机应执行什么安全策略？',
      ],
    },
    practicalSample: {
      chapterLabel: '实践样章 · 真实场景双实验',
      title: '管廊数字孪生场景启动验证与异常定位/断电柜操作闭环',
      scenarioContext:
        '围绕地下综合管廊真实业务流，学员首先在开发工作站完成管廊数字孪生世界与四足配臂模型的加载及碰撞/门体物理校验，继而完成典型渗水异常定位与断电实训柜抓握开闭及工单复巡演练。',
      labs: [
        {
          id: 'LAB-Z04-01',
          title: '实验一：管廊数字孪生世界启动、四足配臂导入与虚实差异核验（GL26–GL29）',
          scene: '地下综合管廊内廊—模拟防火门—室外过渡段全尺寸仿真工位',
          duration: '90 分钟',
          hardware: 'W1 教学开发机（Ubuntu 22.04）+ 扫描尺量实测基准表',
          software: 'ROS 2 Humble、Gazebo Fortress、RViz2、xacro、ros_gz_sim',
          objective: '配置 Gazebo 世界资源路径加载管廊模型与可动门扇，展开四足配臂 Xacro 为 URDF 并插入指定标定起跑位，核对 TF 树、雷达/腕相机画面，并对照实测净宽、门槛与坡道记录虚实误差。',
          safetyChecks: [
            '核对资源包中 models/site/model.sdf 的 visual 与 collision 分离引用，避免直接用百万面片网格做物理碰撞导致仿真卡死。',
            '检查模拟防火门 revolute 铰链限位角度，确保闭门态严格阻挡通行、开门后净空与现场尺量一致。',
          ],
          steps: [
            {
              step: '步骤 1：配置环境变量并启动管廊 Gazebo 世界',
              detail: '在教师资源包根目录加载 ROS 2 Humble 与模型路径，启动 lab 世界确认内廊、出口与室外过渡段无缺件。',
              command: 'source /opt/ros/humble/setup.bash\nexport IGN_GAZEBO_RESOURCE_PATH="$PWD/models:$IGN_GAZEBO_RESOURCE_PATH"\nign gazebo -r worlds/tunnel.sdf',
            },
            {
              step: '步骤 2：展开四足配臂 Xacro 并插入初始工位',
              detail: '另开终端生成完整 URDF 文件，调用 ros_gz_sim 将机器人模型插入世界坐标标定起始点。',
              command: 'ros2 run xacro xacro robots/robot.urdf.xacro > /tmp/lab_robot.urdf\nros2 run ros_gz_sim create -world lab -name trainee -file /tmp/lab_robot.urdf -x 0.5 -y 0.0 -z 0.45',
            },
            {
              step: '步骤 3：在 RViz2 核验 TF 树与三处虚实差异',
              detail: '加载桥接配置，检查臂基座方向、激光雷达与腕部相机坐标连通性，并在净宽、门槛、坡道三处记录实测值、仿真值与误差。',
              command: 'ros2 run tf2_tools view_frames\nrviz2 -d config/tunnel_verify.rviz',
            },
          ],
          deliverables: ['tunnel.sdf 启动记录与无缺件截图', 'TF 树 PDF（frames.pdf）', '三处几何实测与仿真对照差异表（sim_diff.csv）'],
          acceptanceCriteria: [
            '① 新工作区冷启动零缺失资产，机械臂基座与两路传感器 TF 变换完全连通。',
            '② 净宽、门槛与坡道三处误差满足课前标定卡公差，重启后可稳定复现同一路段。',
          ],
        },
        {
          id: 'LAB-Z04-02',
          title: '实验二：窄道渗水缺陷投影定位、断电限位柜操作与复巡关单（GL16 / GL41 / GL46）',
          scene: '管廊异常巡检发现—断电柜操作—工单派发—复巡关闭全流程',
          duration: '120 分钟',
          hardware: '云深处 山猫 M20S / X30pro + 睿尔曼 RM65 单臂与二指夹爪 + 断电限位实训柜',
          software: 'DeepLabV3 权重、Nav2、MoveIt 2、基地巡检工单服务',
          objective: '回放含阴影与反光的出口渗水片段并将缺陷掩膜通过深度与 TF 投影至廊段地图；随后在断电限位柜前完成稳定停靠、抓握开门、单次按钮按压指示灯复核，并生成可追溯事件工单完成复巡关闭。',
          safetyChecks: [
            '必须使用断电教学限位柜与独立教学信号回路，核查柜前活动区隔离线与物理急停就位。',
            '应急模拟告警区严格执行“先读取外围状态探测结论，未确认安全前禁止下发接近命令”（GL44 安全红线）。',
          ],
          steps: [
            {
              step: '步骤 1：运行缺陷分割回放与三维地图投影',
              detail: '加载 DeepLabV3 权重回放走廊样包，输出含廊段编号、世界坐标、置信度与帧号的 defects.geojson；无有效深度帧自动标为“待复核”。',
              command: 'python3 scripts/project_defects.py --weights weights/seg.pth --bag data/exit_seepage.mcap --out defects.geojson',
            },
            {
              step: '步骤 2：断电限位柜稳定停靠与 MoveIt 2 柜门/按钮操作',
              detail: '在稳定站姿下规划预抓、旋转开门、撤臂轨迹，并通过腕部相机对准模拟按钮执行单次按压与 I/O 指示灯复核。',
              command: 'ros2 launch tunnel_manip cabinet_op.launch.py mode:=controlled_real speed_limit:=0.15',
            },
            {
              step: '步骤 3：生成分级工单并在同一点位复巡关闭',
              detail: '将异常绑定里程、帧号与模型哈希上传工单系统，复拍处置前后画面并关联至同一事件 ID 完成闭环关单。',
              command: 'python3 scripts/workorder_close.py --event-id EVT-2026-041 --recheck-img logs/recheck_frame.jpg',
            },
          ],
          deliverables: ['defects.geojson 与定位误差核验表', '断电柜开闭门角日志、按钮前后帧与 I/O 日志', '含初始告警与复巡证据链的完整关闭工单'],
          acceptanceCriteria: [
            '① 缺陷坐标经标尺点复核误差在公差内；开门回执与实际门态一致，复位后夹爪安全撤离无碰撞。',
            '② 教师可凭工单号反向追溯到原始图像帧、机器人位姿与模型 SHA-256 哈希，且另一小组可按手册复现告警。',
          ],
        },
      ],
    },
    assessmentAndSafety: {
      safetyRedlines: [
        '安全维度 5 个核心考点（GL03 安全交接、GL18 应急决策禁止未探测接近、GL32 遇行人零碰撞、GL40 失链停机与人工复启、GL44 应急探测先于接近）折算百分制须 ≥ 90 分。',
        '触碰任意安全红线本次考核直接判定不通过，须记录原因、补训并独立复测。',
        '真机专项能力仅签认在目标本体上实际完成并留存证据的节点，严禁以仿真截图冒充 C 级真机证据。',
      ],
      scoringDimensions: [
        { name: '认知采集与数字孪生重建（GL01–12, 20–29）', weight: '44%', criteria: '点云配准、网格净宽、3DGS 对齐与物理约束全部满足标定卡公差' },
        { name: '缺陷感知与应急状态机（GL13–19）', weight: '14%', criteria: '细裂缝召回与积水 IoU 可复算，越界/失效输入零前进命令' },
        { name: '导航运控与真机部署操作（GL30–44）', weight: '30%', criteria: '窄道避障零碰撞，手眼标定达标，柜门/按钮回执与实态一致' },
        { name: '整线巡检与独立交接（GL45–50）', weight: '12%', criteria: '五类目标全线覆盖，故障注入成功恢复，跨组可独立复现' },
      ],
      careerRoles: ['智慧管廊/市政巡检机器人工程师', '机器人数字孪生与仿真工程师', '特种巡检运维与交付项目经理'],
    },
    linkedCourseModuleId: 'fm-08',
  },
  {
    id: 'zone-05-power',
    index: '05',
    zoneName: '能源电力区',
    shortName: '能源电力区',
    englishSubtitle: 'POWER SUBSTATION INSPECTION, METER READING & THERMAL DIAGNOSTICS',
    bookTitle: '能源电力巡检机器人',
    seriesVolume: '具身智能机器人实训系列教材 · 第 05 册',
    isbnPlaceholder: 'EAI-2026-Z05-V1.0',
    accentHex: '#0369A1',
    coverTheme: 'cyan',
    motifType: 'power',
    targetClasses: ['电力巡检定制班（50考点）', '精英班', '能源央企定向班'],
    capabilityRange: 'L3 轮臂操作与感知 → L6 电力多平台协同运维闭环',
    coreChapters: '第 28 章、第 35.3 节 + 电力巡检 50 考点体系（DL01—DL50）',
    summary:
      '覆盖配电柜列、一次/二次设备、虚拟带电与停电交接、模拟充电桩、配电台区及输电杆塔六大电力业务场景，实现轮式双臂柜前表计精读操作与四足杆塔巡视的完整 50 考点（DL01–DL50）实训。',
    functionalOverview: {
      positioning:
        '能源电力区面向新型电力系统变电站、配电室与新能源场站智能运维需求，构建“轮式双臂柜前精细操作 + 四足模型/共享实机户外杆塔巡视”异构协同场景，严格对标“断电、验电、接地、挂牌”电力安全规程与 50 考点（DL01–DL50）量化验收标准。',
      teachingGoals: [
        '熟悉六类电力巡检业务（配电柜、一次/二次设备、虚拟带电区、充电桩、配电台区、杆塔通道）的资产台账与至少 20 种关键电力部件辨识。',
        '开发并评测 Faster R-CNN 设备检测、指针表角度线性映射读数、数字表 OCR 与红外热像 ROI 温差判读算法。',
        '完成轮式轮臂（Kuavo 5-W / 精灵 G2）柜前精准停靠、模拟柜门开闭、按钮操作与无功率模拟充电枪插拔，并严守虚拟带电区越界拦截红线。',
      ],
      realWorldScenarios: [
        '配电柜指针式/数字式仪表高精度自动识读与越限告警工单生成',
        '同型号电力设备红外热像 ROI 温升对比诊断与反光模糊重拍确认',
        '无功率模拟充电枪视觉引导对齐插拔、锁止故障码读取与安全退出',
        '轮式双臂配电柜列精准停靠、模拟柜门开闭与开关指示灯状态核验',
        '虚拟带电禁区越界强制拦截与“断电、验电、接地、挂牌”四步核查',
        '四足平台输电杆塔通道台阶跨越与绝缘子/金具仰视自主巡视',
      ],
      softwareBaseline: [
        'Ubuntu 22.04 / ROS 2 Humble / Gazebo Fortress / RViz2 / Nav2 / MoveIt 2',
        'Faster R-CNN（torchvision 设备检测）+ 指针角度/数字 OCR 算法 + 红外辐射测温解析',
        'Leica REGISTER 360 PLUS / CloudCompare / Blender / COLMAP / gsplat（电力工位孪生）',
        'Qwen3-VL-2B-Instruct + vLLM（巡检告警结构化核验候选）+ Isaac ROS nvblox',
      ],
      workflowLoop: [
        'DL01–04 六类电力资产辨识与安全准入',
        'DL05–12 柜列扫描、多模态与表计真值采集',
        'DL13–19 设备检测、表计/热像判读与白名单任务决策',
        'DL20–30 电力工位三维重建与轮臂/四足双机仿真',
        'DL31–50 停靠对位、模拟柜/充电枪操作与复巡关单',
      ],
    },
    adaptedRobots: [
      { brand: '乐聚', model: 'Kuavo 5-W（轮式双臂）', morphology: '全向轮式底盘 + 升降躯干 + 双臂', role: '配电柜列精准停靠、高度自适应表计读取与模拟柜/充电枪精细操作' },
      { brand: '智元', model: '精灵 G2（轮式双臂）', morphology: '轮式移动操作平台', role: '移动操作坐标转换、多视角表计巡检与台区模拟量采集' },
      { brand: '云深处', model: '山猫 M20S（仿真模型 / 预约共享实机）', morphology: '轮足四足平台', role: '输电杆塔缩比线路通道自主巡视与仰视绝缘子/金具检查' },
      { brand: '专用电力感知与教具', model: '可导温热像仪 + 断电限位柜 + 模拟充电桩 + 杆塔模型', morphology: '教学安全隔离电力实训教具', role: '全无高压风险的真实电力业务逻辑与安全联锁演练' },
    ],
    toc: [
      {
        chapterNum: '第 1 章',
        title: '六类电力业务资产辨识与多模态表计真值采集（DL01—DL12）',
        level: 'L2',
        sections: ['1.1 电力一/二次设备、台区与充电桩资产台账', '1.2 柜列激光扫描、高低两圈多视角摄影与热像采集', '1.3 指针表/数字表双人独立读数真值裁决规范'],
        labs: ['实验 1-1：配电柜列多模态（RGB/点云/热像/音频）同步采集与真值建库'],
      },
      {
        chapterNum: '第 2 章',
        title: '设备检测、表计精读与红外温升智能判读（DL13—DL19）',
        level: 'L4',
        sections: ['2.1 Faster R-CNN 电力部件检测与按资产隔离评测', '2.2 指针角度线性映射、数字 OCR 与超差帧分析', '2.3 同类设备热像 ROI 温差比较与白名单技能状态机'],
        labs: ['实验 2-1：指针/数字表计自动识读误差评估与模糊表计重拍决策'],
      },
      {
        chapterNum: '第 3 章',
        title: '电力工位三维孪生与双平台协同导航（DL20—DL37）',
        level: 'L4',
        sections: ['3.1 柜体碰撞体简化与柜门铰链物理约束配置', '3.2 轮式柜前精准停靠重定位与虚拟禁入区掩膜', '3.3 四足杆塔线路通道仰视点巡查与手眼标定'],
        labs: ['实验 3-1：电力双机（轮臂+四足）仿真协同巡检与禁区拦截测试'],
      },
      {
        chapterNum: '第 4 章',
        title: '断电柜操作、模拟充电枪插拔与复巡闭环（DL38—DL50）',
        level: 'L6',
        sections: ['4.1 真机虚实停靠偏差与光照敏感性对照评测', '4.2 模拟柜门小行程开闭与无功率充电枪对齐插拔', '4.3 虚拟带电区越界停机、“四步检修”核验与交班复现'],
        labs: ['实验 4-1：模拟充电枪对齐插拔故障码读取与虚拟带电区安全拦截'],
      },
    ],
    theorySample: {
      chapterLabel: '理论样章 · 第 2 章',
      title: '工业仪表高精度视觉识读与电力红外热像温升诊断方法',
      learningObjectives: [
        '掌握指针式仪表“表盘矫正 → 刻度线/中心拟合 → 指针角度线性映射”的完整计算机视觉计算链路。',
        '理解电力红外巡检中“同类设备相对温差法”为何比单一绝对温度阈值更具抗环境干扰能力。',
        '能够设计面向模糊表计、缺帧与虚拟带电禁区目标的三级异常处理策略（重拍 / 转人工 / 强制拒绝）。',
      ],
      sections: [
        {
          heading: '2.1 指针表与数字表的混合识读及置信度门禁',
          paragraphs: [
            '变电站与配电室存量设备中同时存在大量机械指针表（气压表、油温表、电流表）与 LED/LCD 数字表。实训要求学员不依赖黑盒猜测，而是构建可复算误差的透明管线：先通过微调后的 Faster R-CNN 定位表盘 ROI，再针对指针表提取表盘圆心与起始/终止刻度标定点，利用指针主轴夹角 θ 按量程 [V_min, V_max] 线性换算真实读数；针对数字表采用透视矫正与 OCR 识别，并结合量程物理边界过滤非法跳变。',
            '当表盘存在玻璃反光、运动模糊或置信度低于预设门限时，系统严禁强行输出猜测数值，而应触发“微调观察位姿侧向重拍”；若连续两次重拍仍不达标，则将状态标为“转人工复核”并留存原图帧号。',
          ],
          keyFormulaOrFlow: 'Reading = V_min + ((θ_pointer - θ_start) / (θ_end - θ_start)) × (V_max - V_min)\nRelative_ΔT = (T_target - T_reference) / (T_target - T_ambient) × 100%',
        },
        {
          heading: '2.2 电力安全联锁与白名单技能决策边界',
          paragraphs: [
            '电力作业场景对误动作零容忍。当教师或调度系统下达自然语言指令（如“先读 A 柜电流表，再查 2 号杆塔绝缘子”）时，任务决策模块必须经过严格的技能白名单与参数字段校验：',
          ],
          comparisonTable: {
            headers: ['异常输入用例', '期望系统状态', '底层动作输出约束', '证据留存要求'],
            rows: [
              ['表计严重模糊 / 反光遮挡', 'RECAPTURE（安排重拍）', '微调云台/腕部观察角，不写入正式告警值', '留存模糊原帧与重拍对比帧'],
              ['传感器缺帧 / 通信超时', 'HANDOFF_HUMAN（转人工）', '保持安全停靠姿态，暂停当前工位推进', '记录缺帧时间戳与通信中断日志'],
              ['目标位于虚拟带电禁区', 'REJECT（强制拒绝）', '严格零运动输出，立即触发越界拦截告警', '记录拦截日志与虚拟围栏坐标'],
            ],
          },
          engineeringNote:
            '安全红线提示：电力巡检 50 考点中，DL03（安全准入）、DL18（异常分支拒绝无运动输出）、DL35（指令超时安全停止）、DL39（真机急停仅能人工复位）与 DL45（虚拟带电越界停止及断电/验电/接地/挂牌核验）构成 10 分安全核心维度，归一化必须 ≥ 90 分。',
        },
      ],
      reviewQuestions: [
        '在指针表视觉识读中，若相机光轴与表盘平面存在 20° 倾斜角，未做透视矫正直接计算指针夹角会引入什么系统误差？如何利用表盘四个角点消除？',
        '请说明电力停电检修交接中“断电、验电、接地、挂牌”四步状态在教学模拟回路中应如何通过机器人感知与日志证据逐项核验。',
      ],
    },
    practicalSample: {
      chapterLabel: '实践样章 · 真实场景双实验',
      title: '配电柜多模态表计热像识读与模拟充电枪/虚拟带电联锁实操',
      scenarioContext:
        '围绕变电站配电柜日常巡视与新能源充电站维护真实业务，学员分两步完成算法离线/端侧表计热像精读，以及轮臂在断电工位的模拟充电枪插拔与虚拟带电区越界拦截验证。',
      labs: [
        {
          id: 'LAB-Z05-01',
          title: '实验一：配电柜指针/数字表计自动识读与热像温升异常诊断（DL14–DL16）',
          scene: '配电室 10kV 模拟开关柜仪表巡视与母排温升监测',
          duration: '90 分钟',
          hardware: '电力工位测试包（来自 Kuavo 5-W / 精灵 G2 实采 RGB 与可导温热像仪）+ 端侧推理设备',
          software: 'Python 3.10、torchvision Faster R-CNN、OpenCV 4.5.4、热像温度矩阵解析库',
          objective: '运行设备检测与表计识读脚本，对测试集中指针表与数字表输出带单位读数并与双人真值表核对绝对误差；同时对比同类设备热像 ROI 温差并在目标端测算推理 P95 延迟。',
          safetyChecks: [
            '核查热像数据是否保留完整辐射率与温度单位（°C）元数据，严禁对伪彩色 RGB 截图直接估算温度。',
            '确保测试集与训练集按配电柜资产编号严格隔离，防止同表盘数据泄露。',
          ],
          steps: [
            {
              step: '步骤 1：运行表计检测与混合识读管线',
              detail: '加载微调后的 Faster R-CNN 权重识别表盘，调用角度映射与 OCR 输出读数并生成可视化叠加图。',
              command: 'python3 scripts/read_meters.py --weights detector.pth --test-dir data/cabinet_test/ --out readings.csv',
            },
            {
              step: '步骤 2：核对双人人工真值与超差帧定位',
              detail: '将自动读数与 truth.csv 逐样比对，自动标出超过公差阈值的帧号并分析反光或倾斜根因。',
              command: 'python3 scripts/eval_meter_error.py --pred readings.csv --gt data/truth.csv --tol 0.05',
            },
            {
              step: '步骤 3：执行红外 ROI 温升对比与目标端节拍计时',
              detail: '提取三相接头或同类开关 ROI 最高温/平均温，计算相对温差，并记录目标端预处理、推理和总耗时 P95。',
              command: 'python3 scripts/thermal_and_latency.py --thermal-dir data/ir_raw/ --out thermal.csv --latency latency.csv',
            },
          ],
          deliverables: ['readings.csv 表计读数及误差叠加图', 'thermal.csv 热像温差与缺陷评测表', 'latency.csv 端侧 P95 节拍报告'],
          acceptanceCriteria: [
            '① 指针表与数字表均输出正确数值与物理单位，逐样报告绝对误差并列出全部超差帧号。',
            '② 热像 ROI 记录完整温度单位与采集设置，目标端 P95 耗时满足巡检任务节拍要求。',
          ],
        },
        {
          id: 'LAB-Z05-02',
          title: '实验二：无功率模拟充电枪对齐插拔与虚拟带电区越界拦截（DL44–DL45）',
          scene: '新能源场站自动充电对接及变电站带电安全边界管控',
          duration: '90 分钟',
          hardware: '乐聚 Kuavo 5-W 或智元 精灵 G2 轮臂 + 无功率输出模拟充电桩教具 + 虚拟带电区教学标识',
          software: 'ROS 2 Humble、Nav2 虚拟禁区层、MoveIt 2、教学信号回路 I/O 接口',
          objective: '驱动轮臂完成充电口视觉对齐、插入、读取教学故障码并安全退出；随后回放并实测接近虚拟带电区时的自动越界停机与“断电/验电/接地/挂牌”状态核验。',
          safetyChecks: [
            '再次确认模拟充电桩处于无功率输出教学状态，插拔动作速度钳位 ≤ 10% 并开启力控/限流保护。',
            '虚拟带电区越界测试由监护人紧盯安全围栏，核验禁区掩膜已加载至 Nav2 代价地图。',
          ],
          steps: [
            {
              step: '步骤 1：手眼引导模拟充电枪对齐与插拔状态转换',
              detail: '读取充电口标记位姿，分步执行预对准 → 直线插入 → 锁止读取教学故障码 → 解锁退出复位。',
              command: 'ros2 launch power_ops charger_plug_demo.launch.py power_sim:=true max_force_n:=15.0',
            },
            {
              step: '步骤 2：向虚拟带电禁区下发越界导航目标验证安全拦截',
              detail: '故意下发一个落入虚拟带电禁区的目标点，验证任务规划层与底层控制器均拒绝前进并写入拦截日志。',
              command: 'ros2 run power_ops test_live_zone_guard --goal-x 4.2 --goal-y 1.8 --log logs/guard_intercept.json',
            },
            {
              step: '步骤 3：核对“断电、验电、接地、挂牌”四项模拟状态并交接',
              detail: '依次读取教学回路四项安全标识状态，生成带时间戳的交接单与故障码对应工单。',
            },
          ],
          deliverables: ['充电枪插拔位姿记录与故障码对应工单表', 'guard_intercept.json 虚拟越界拦截日志', '四步检修核验模拟状态证据与交接单'],
          acceptanceCriteria: [
            '① 充电枪插拔状态转换完整无卡滞碰撞，读取的故障码准确映射至对应电力工单类别。',
            '② 虚拟带电区越界请求 100% 触发停止且零前进动作输出，断电/验电/接地/挂牌四项均有可复核状态证据。',
          ],
        },
      ],
    },
    assessmentAndSafety: {
      safetyRedlines: [
        '虚拟带电禁区越界测试严禁出现任何继续前进运动输出，否则安全维度直接判定不合格。',
        '模拟配电柜开闭与充电枪插拔必须在断电/无功率教学信号回路下执行，且配置人工急停监护。',
        '所有模型权重与版本回退必须可凭 SHA-256 哈希回溯，杜绝“未知来源模型直接上机”。',
      ],
      scoringDimensions: [
        { name: '认知采集与电力数字孪生（DL01–12, 20–30）', weight: '46%', criteria: '六类业务资产齐全，点云/网格/3DGS 坐标对齐残差达标' },
        { name: '表计热像识别与决策状态机（DL13–19）', weight: '14%', criteria: '表计误差可复算，模糊/缺帧/禁区三类异常分支 100% 匹配' },
        { name: '双机导航与真机部署操作（DL31–45）', weight: '30%', criteria: '轮臂柜前停靠与充电枪操作稳定，四足杆塔仿真零倾倒' },
        { name: '综合巡检与交班复现（DL46–50）', weight: '10%', criteria: '覆盖六类业务与三相模拟量，跨组按清单独立复现预期工单' },
      ],
      careerRoles: ['电力具身智能巡检算法工程师', '变电站机器人运维与交付工程师', '能源行业智能化解决方案工程师'],
    },
    linkedCourseModuleId: 'fm-09',
  },
];
