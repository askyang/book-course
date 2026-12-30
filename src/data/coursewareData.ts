import { CoursewareBundle, SlideContent, SyllabusChapter } from '../types/curriculum';
import { FOUNDATION_COURSEWARE_PART1 } from './coursewareFoundationPart1';
import { FOUNDATION_COURSEWARE_PART2 } from './coursewareFoundationPart2';
import { SYLLABUS_PARTS } from './syllabusData';

export const FOUNDATION_COURSEWARE: CoursewareBundle[] = [
  ...FOUNDATION_COURSEWARE_PART1,
  ...FOUNDATION_COURSEWARE_PART2,
];

export function getFoundationCourseware(id: string): CoursewareBundle {
  return FOUNDATION_COURSEWARE.find((c) => c.id === id) ?? FOUNDATION_COURSEWARE[0];
}

export function getCoursewareForFullChapter(chapter: SyllabusChapter): CoursewareBundle {
  const part = SYLLABUS_PARTS.find((p) => p.id === chapter.partId);
  const partLabel = part ? `${part.partLabel} · ${part.title}` : chapter.moduleCode;
  const uniqueHardware = Array.from(new Set(chapter.sections.map((s) => s.hardware))).slice(0, 3).join(' / ');
  const foundationCount = chapter.sections.filter((s) => s.inFoundation).length;

  const slides: SlideContent[] = [
    {
      id: `ch${chapter.chapterNum}-s1`,
      slideNumber: 1,
      layout: 'cover',
      kicker: `${partLabel} · 第 ${chapter.chapterNum} 章 · ${chapter.level}`,
      title: `第 ${chapter.chapterNum} 章 ${chapter.title}`,
      subtitle: `授课区域：${chapter.primaryZone} · 课程层级：${chapter.tier}（基础班覆盖 ${foundationCount}/${chapter.sections.length} 节）`,
      callout: `软件基线：${chapter.softwareEnv}`,
      speakerNotes: `本章隶属${partLabel}，聚焦${chapter.title}。请先向学员明确本章对应的实训区域与真机/离线实验边界。`,
    },
    {
      id: `ch${chapter.chapterNum}-s2`,
      slideNumber: 2,
      layout: 'concept',
      kicker: `章节知识体系 · 第 ${chapter.chapterNum} 章`,
      title: '本章核心教学节次与能力定位',
      bullets: chapter.sections.map(
        (s) => `${s.code} ${s.title}${s.inFoundation ? (s.isCapstone ? '（基础班综合选做）' : '（基础班必修）') : '（进阶/拓展）'}`
      ),
      callout: `主授课区域：${chapter.primaryZone} · 能力目标：达标 ${chapter.level} 级工程产出`,
      speakerNotes: `逐节梳理本章 ${chapter.sections.length} 个小节的递进关系，提示基础班与进阶班的边界划分。`,
    },
    {
      id: `ch${chapter.chapterNum}-s3`,
      slideNumber: 3,
      layout: 'table',
      kicker: '逐节硬件适配与厂家接口清单',
      title: '真机/离线环境与开放接口映射表',
      tableData: {
        headers: ['小节', '课程内容', '建议硬件/环境', '需厂家开放接口或资料'],
        rows: chapter.sections.map((s) => [s.code, s.title, s.hardware, s.vendorInterface]),
      },
      speakerNotes: '对照《北航大纲-逐节硬件与厂家接口清单》，强调不同品牌样机在开课前均须核对固件与接口读写权限。',
    },
    {
      id: `ch${chapter.chapterNum}-s4`,
      slideNumber: 4,
      layout: 'architecture',
      kicker: '实训实施路径',
      title: '“环境基线 → 仿真/离线验证 → 受控真机 → 证据归档”闭环',
      flowSteps: [
        { label: '01 环境基线锁定', desc: chapter.softwareEnv },
        { label: '02 原理与离线预演', desc: `基于 ${chapter.sections[0]?.hardware ?? '教学工作站'} 完成离线样例跑通与参数校核` },
        { label: '03 受控真机/平台实操', desc: `在 ${chapter.primaryZone} 依据开放接口核验执行状态与回执` },
        { label: '04 留证与复盘验收', desc: '归档运行日志、量化评测数据与异常处置记录，形成可复现工程交付' },
      ],
      speakerNotes: '贯彻基地“80% 仿真/离线预演 + 20% 受控真机验证”的统一实训节拍。',
    },
    {
      id: `ch${chapter.chapterNum}-s5`,
      slideNumber: 5,
      layout: 'code',
      kicker: '标准环境检查与运行脚手架',
      title: `第 ${chapter.chapterNum} 章实训启动与证据采集模板`,
      codeSnippet: {
        language: 'bash',
        filename: `ch${String(chapter.chapterNum).padStart(2, '0')}_run.sh`,
        code: `#!/usr/bin/env bash
# 第 ${chapter.chapterNum} 章：${chapter.title}
# 主实训区域：${chapter.primaryZone}
source /opt/ros/humble/setup.bash
export CHAPTER_DIR="$HOME/evidence/ch${String(chapter.chapterNum).padStart(2, '0')}"
mkdir -p "$CHAPTER_DIR"

# 1. 记录本章冻结软件基线与设备信息
echo "Chapter ${chapter.chapterNum}: ${chapter.title}" > "$CHAPTER_DIR/env.txt"
date -Iseconds >> "$CHAPTER_DIR/env.txt"
printenv ROS_DISTRO ROS_DOMAIN_ID >> "$CHAPTER_DIR/env.txt"

# 2. 启动本章预置验证入口（运行前核对安全围栏与只读/受控权限）
ros2 launch edu_ch${String(chapter.chapterNum).padStart(2, '0')} chapter_demo.launch.py record_dir:="$CHAPTER_DIR"`,
      },
      callout: '操作前须确认本组 ROS_DOMAIN_ID 隔离配置与安全监护人就位状态。',
      speakerNotes: '指导学员建立统一证据目录结构，确保实验数据可追溯、可复算。',
    },
    {
      id: `ch${chapter.chapterNum}-s6`,
      slideNumber: 6,
      layout: 'lab',
      kicker: '真实场景配套实验（2 项）',
      title: `第 ${chapter.chapterNum} 章实操任务与验收标准`,
      bullets: [
        ...chapter.featuredLabs.map(
          (lab, idx) => `实验 ${chapter.chapterNum}.${idx + 1}｜${lab.name}（场景：${lab.scene} · 硬件：${lab.hardware} · 交付：${lab.deliverable}）`
        ),
        '统一安全与验收门槛：安全规范与急停响应为否决项，提交物须含可复核的时间戳日志与版本快照。',
      ],
      speakerNotes: '每章均配备 2 项紧贴真实工程场景的实操任务，教师按证据清单逐项打分。',
    },
  ];

  const labManualMd = `# 实验手册｜第 ${chapter.chapterNum} 章 ${chapter.title}

> **所属模块**：${partLabel}（${chapter.moduleCode}）  
> **能力等级**：${chapter.level} · **课程分类**：${chapter.tier}  
> **主实训区域**：${chapter.primaryZone}  
> **软件环境基线**：${chapter.softwareEnv}

---

## 本章逐节硬件与接口适配总览

| 小节 | 内容主题 | 实训区域 | 建议硬件或离线环境 | 厂家开放接口与资料要求 |
| :--- | :--- | :--- | :--- | :--- |
${chapter.sections
  .map((s) => `| ${s.code} | ${s.title} | ${s.zone} | ${s.hardware} | ${s.vendorInterface} |`)
  .join('\n')}

---

${chapter.featuredLabs
  .map(
    (lab, idx) => `## 实验 ${chapter.chapterNum}.${idx + 1}：${lab.name}

### 1. 真实场景背景
- **应用场景**：${lab.scene}
- **适配硬件**：${lab.hardware}
- **核心交付物**：${lab.deliverable}

### 2. 上机前安全与环境核查
- [ ] 已确认实训区域安全围栏闭环、急停装置触手可及且无无关人员进入活动半径。
- [ ] 已核对软件环境基线（${chapter.softwareEnv}）并导出 \`env.txt\` 快照。
- [ ] 已在离线样例或仿真环境中跑通核心逻辑与停止分支，经指导教师确认后上真机。

### 3. 标准实施步骤
1. **准备与初始化**：进入 \`~/robot_ws/ch${String(chapter.chapterNum).padStart(2, '0')}\`，核查目标本体网络连通性、电池电量（≥ 30%）及接口读写权限。
2. **核心任务执行**：按本章 ${chapter.sections.map((s) => s.code).join(' / ')} 接口规范启动节点或脚本，记录完整传感器输入、中间决策状态与动作执行回执。
3. **异常与边界验证**：验证至少一例典型边界条件（如低置信度、通信超时或软限位越界），确认系统安全停机或转人工复核。
4. **证据整理与归档**：将原始日志、指标统计表与演示截图/录像保存至 \`~/evidence/ch${String(chapter.chapterNum).padStart(2, '0')}/lab_${idx + 1}/\`。

### 4. 可核验验收判据
- [ ] 交付物（${lab.deliverable}）完整、带时间戳且可独立复核。
- [ ] 全程遵守基地安全红线，无碰撞、无越权修改锁版系统配置。
`
  )
  .join('\n---\n\n')}
`;

  const operationManualMd = `# 操作手册｜第 ${chapter.chapterNum} 章 ${chapter.title}（现场运行 SOP）

## 1. 适用区域与设备基线
- **主实训区域**：${chapter.primaryZone}
- **主要适配硬件**：${uniqueHardware || '教学工作站'}
- **冻结软件环境**：${chapter.softwareEnv}

## 2. 上机前准备与权限核验
1. **核对硬件 SN 与固件**：登录教学终端记录所用本体序列号（SN）、固件版本与 SDK 版本，确保与本章节适配清单一致。
2. **多组隔离配置**：按小组编号设置独立 \`ROS_DOMAIN_ID\` 与命名空间，严禁跨组发送控制指令。
3. **安全监护就位**：涉及运动控制、机械臂末端操作或遥操数采时，必须实行“1 操作员 + 1 持遥控急停监护员”双人配合制。

## 3. 标准启动与数据留证命令
\`\`\`bash
# 1. 加载环境与隔离域
source /opt/ros/humble/setup.bash
export ROS_DOMAIN_ID=2${chapter.chapterNum % 9}

# 2. 只读连通性核验
ros2 node list
ros2 topic list | head -n 20

# 3. 录制关键验收话题（按实验需求调整）
mkdir -p ~/evidence/ch${String(chapter.chapterNum).padStart(2, '0')}
ros2 bag record -o ~/evidence/ch${String(chapter.chapterNum).padStart(2, '0')}/run_bag /tf /tf_static /joint_states
\`\`\`

## 4. 急停与常见异常处置表
| 异常情况 | 优先处置步骤 | 恢复前提条件 |
| :--- | :--- | :--- |
| 本体轨迹异常或逼近边界 | 立即触发物理急停或无线遥控急停，切勿徒手硬拉连杆 | 排查日志根因、清场并由监护人执行人工确认复位 |
| SDK/ROS 接口超时或无回执 | 检查网络 \`ping\`、端口占用及厂商桥接进程状态 | 恢复链路后先做只读查询，确认正常再续行任务 |
| 传感数据丢帧或时钟不同步 | 核查 USB 3.0 链路、NTP/PTP 时钟与主机 CPU/GPU 负载 | 调整采样分辨率或降频复测，合格后方可入库 |

## 5. 实验结束复位清单
- 正常退出全部运行节点并保存 \`~/evidence/ch${String(chapter.chapterNum).padStart(2, '0')}/\` 目录。
- 将样机切回安全待机/趴下姿态后按手册断电，登记电池剩余电量及异常报修项。
`;

  return {
    id: `ch-${String(chapter.chapterNum).padStart(2, '0')}`,
    code: `CH ${String(chapter.chapterNum).padStart(2, '0')}`,
    title: `第 ${chapter.chapterNum} 章 ${chapter.title}`,
    track: 'full',
    partOrGroup: partLabel,
    zone: chapter.primaryZone,
    hardware: uniqueHardware || '教学工作站',
    level: chapter.level,
    slides,
    labManualMd,
    operationManualMd,
  };
}
