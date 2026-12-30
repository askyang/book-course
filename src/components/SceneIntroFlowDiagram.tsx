import React from 'react';
import { SceneIntroDiagram } from '../data/bookFusedTypes';

interface SceneIntroFlowDiagramProps {
  diagram: SceneIntroDiagram;
}

/**
 * 第 1 章 1.2 节「场景引入」专用出版级矢量流程图（图 1-3）
 * 借鉴系列教材 4 种经典信息图范式：
 * - snake: 3×2 蛇形流转图（如数采任务单到数据集入库 6 步）
 * - pipeline: 5 步横向运行链路 + 下挂橘色风险/失败点分支
 * - hierarchy: 整机 → 分系统 → 部位 → 部件四级收敛排查树
 * - loop: 感知 → 决策 → 执行三段闭环与四类失败点
 */
export const SceneIntroFlowDiagram: React.FC<SceneIntroFlowDiagramProps> = ({ diagram }) => {
  const renderSnake = () => {
    const nodes = diagram.nodes.slice(0, 6);
    // 3 columns × 2 rows, snake connection: 0->1->2, 2 down to 3 (left), 3->4->5
    const cols = [24, 240, 456];
    const rowY = [22, 118];
    const boxW = 190;
    const boxH = 62;

    return (
      <svg
        viewBox="0 0 670 210"
        className="w-full h-auto block"
        role="img"
        aria-label={diagram.figureLabel}
      >
        <defs>
          <marker
            id="scene-arrow-blue"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#0030FF" />
          </marker>
        </defs>

        {/* Horizontal arrows Row 1 */}
        <line x1={214} y1={53} x2={236} y2={53} stroke="#0030FF" strokeWidth="1.5" markerEnd="url(#scene-arrow-blue)" />
        <line x1={430} y1={53} x2={452} y2={53} stroke="#0030FF" strokeWidth="1.5" markerEnd="url(#scene-arrow-blue)" />

        {/* Turn connector from node 03 bottom-center back to node 04 top-center */}
        <path
          d="M 551 84 L 551 101 L 119 101 L 119 114"
          fill="none"
          stroke="#0030FF"
          strokeWidth="1.4"
          strokeDasharray="4 3"
          markerEnd="url(#scene-arrow-blue)"
        />

        {/* Horizontal arrows Row 2 */}
        <line x1={214} y1={149} x2={236} y2={149} stroke="#0030FF" strokeWidth="1.5" markerEnd="url(#scene-arrow-blue)" />
        <line x1={430} y1={149} x2={452} y2={149} stroke="#0030FF" strokeWidth="1.5" markerEnd="url(#scene-arrow-blue)" />

        {nodes.map((node, idx) => {
          const r = idx < 3 ? 0 : 1;
          const c = idx % 3;
          const x = cols[c];
          const y = rowY[r];
          const isSecondRow = r === 1;
          return (
            <g key={node.step}>
              <rect
                x={x}
                y={y}
                width={boxW}
                height={boxH}
                rx={6}
                fill={isSecondRow ? '#F8FAFF' : '#FFFFFF'}
                stroke={isSecondRow ? '#0030FF' : '#CBD5E1'}
                strokeWidth={isSecondRow ? '1.3' : '1.2'}
              />
              <circle cx={x + 6} cy={y + 6} r={11} fill={isSecondRow ? '#0030FF' : '#251B63'} />
              <text
                x={x + 6}
                y={y + 10}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="10"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.step}
              </text>
              <text
                x={x + boxW / 2}
                y={y + 27}
                textAnchor="middle"
                fill="#251B63"
                fontSize="13"
                fontWeight="700"
              >
                {node.title}
              </text>
              <text
                x={x + boxW / 2}
                y={y + 47}
                textAnchor="middle"
                fill="#64748B"
                fontSize="10.5"
              >
                {node.detail}
              </text>
            </g>
          );
        })}

        <text x="335" y="201" textAnchor="middle" fill="#64748B" fontSize="11">
          {diagram.footerNote}
        </text>
      </svg>
    );
  };

  const renderPipeline = () => {
    const nodes = diagram.nodes.slice(0, 5);
    const count = nodes.length;
    const totalW = 680;
    const gap = 14;
    const marginX = 14;
    const boxW = Math.floor((totalW - marginX * 2 - gap * (count - 1)) / count);
    const boxH = 68;
    const boxY = 22;
    const hasRisk = nodes.some((n) => Boolean(n.risk));
    const viewH = hasRisk ? 168 : 122;

    return (
      <svg
        viewBox={`0 0 ${totalW} ${viewH}`}
        className="w-full h-auto block"
        role="img"
        aria-label={diagram.figureLabel}
      >
        <defs>
          <marker
            id="pipe-arrow-blue"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#0030FF" />
          </marker>
          <marker
            id="pipe-arrow-orange"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#FF5A00" />
          </marker>
        </defs>

        {nodes.map((node, idx) => {
          const x = marginX + idx * (boxW + gap);
          const cx = x + boxW / 2;
          const isLast = idx === count - 1;
          return (
            <g key={node.step}>
              {!isLast && (
                <line
                  x1={x + boxW}
                  y1={boxY + boxH / 2}
                  x2={x + boxW + gap - 2}
                  y2={boxY + boxH / 2}
                  stroke="#0030FF"
                  strokeWidth="1.5"
                  markerEnd="url(#pipe-arrow-blue)"
                />
              )}
              <rect
                x={x}
                y={boxY}
                width={boxW}
                height={boxH}
                rx={6}
                fill={isLast ? '#F4F7FF' : '#FFFFFF'}
                stroke={isLast ? '#0030FF' : '#CBD5E1'}
                strokeWidth="1.25"
              />
              <circle cx={x + 6} cy={boxY + 5} r={10.5} fill={isLast ? '#0030FF' : '#251B63'} />
              <text
                x={x + 6}
                y={boxY + 9}
                textAnchor="middle"
                fill="#FFFFFF"
                fontSize="9.5"
                fontWeight="700"
                fontFamily="JetBrains Mono, monospace"
              >
                {node.step}
              </text>
              <text
                x={cx}
                y={boxY + 29}
                textAnchor="middle"
                fill="#251B63"
                fontSize="12"
                fontWeight="700"
              >
                {node.title}
              </text>
              <text
                x={cx}
                y={boxY + 49}
                textAnchor="middle"
                fill="#64748B"
                fontSize="9.8"
              >
                {node.detail}
              </text>

              {node.risk && (
                <g>
                  <line
                    x1={cx}
                    y1={boxY + boxH}
                    x2={cx}
                    y2={boxY + boxH + 22}
                    stroke="#FF5A00"
                    strokeWidth="1.2"
                    strokeDasharray="3 2"
                    markerEnd="url(#pipe-arrow-orange)"
                  />
                  <rect
                    x={x - 3}
                    y={boxY + boxH + 25}
                    width={boxW + 6}
                    height={22}
                    rx={4}
                    fill="#FFF7ED"
                    stroke="#FDBA74"
                    strokeWidth="1"
                  />
                  <text
                    x={cx}
                    y={boxY + boxH + 39.5}
                    textAnchor="middle"
                    fill="#C2410C"
                    fontSize="9.5"
                    fontWeight="600"
                  >
                    ▸ {node.risk}
                  </text>
                </g>
              )}
            </g>
          );
        })}

        <text
          x={totalW / 2}
          y={viewH - 8}
          textAnchor="middle"
          fill="#64748B"
          fontSize="10.8"
        >
          {diagram.footerNote}
        </text>
      </svg>
    );
  };

  const renderHierarchy = () => {
    const tiers = diagram.hierarchyTiers ?? {
      root: '整机',
      tier2: ['感知系统', '执行系统', '控制系统', '电源系统', '通信系统'],
      tier3: ['关节模组', '末端执行器', '线缆与接插件'],
      tier4: ['减速器', '编码器（根因）', '夹爪 / 吸盘', '航插 / 排线'],
    };

    return (
      <svg
        viewBox="0 0 670 218"
        className="w-full h-auto block"
        role="img"
        aria-label={diagram.figureLabel}
      >
        <defs>
          <marker
            id="hier-arrow"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#64748B" />
          </marker>
        </defs>

        {/* Tier 1: Root */}
        <rect x={235} y={8} width={200} height={30} rx={6} fill="#251B63" />
        <text x={335} y={27} textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
          {tiers.root}
        </text>

        {/* Connectors Tier 1 -> Tier 2 */}
        {tiers.tier2.map((_, i) => {
          const cx = 74 + i * 130;
          return (
            <line
              key={i}
              x1={335}
              y1={38}
              x2={cx}
              y2={58}
              stroke="#94A3B8"
              strokeWidth="1.15"
              markerEnd="url(#hier-arrow)"
            />
          );
        })}

        {/* Tier 2 */}
        {tiers.tier2.map((label, i) => {
          const x = 18 + i * 130;
          const isFocus = i === 1;
          return (
            <g key={label}>
              <rect
                x={x}
                y={60}
                width={112}
                height={30}
                rx={5}
                fill={isFocus ? '#EEF2FF' : '#FFFFFF'}
                stroke={isFocus ? '#0030FF' : '#CBD5E1'}
                strokeWidth={isFocus ? '1.4' : '1.1'}
              />
              <text
                x={x + 56}
                y={79}
                textAnchor="middle"
                fill={isFocus ? '#0030FF' : '#251B63'}
                fontSize="11.5"
                fontWeight="700"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Connectors Tier 2 (执行系统) -> Tier 3 */}
        {[170, 335, 500].map((cx, i) => (
          <line
            key={i}
            x1={204}
            y1={90}
            x2={cx}
            y2={108}
            stroke="#0030FF"
            strokeWidth="1.2"
            markerEnd="url(#hier-arrow)"
          />
        ))}

        {/* Tier 3 */}
        {tiers.tier3.map((label, i) => {
          const cx = 170 + i * 165;
          const isFocus = i === 0;
          return (
            <g key={label}>
              <rect
                x={cx - 64}
                y={110}
                width={128}
                height={28}
                rx={5}
                fill={isFocus ? '#EEF2FF' : '#FFFFFF'}
                stroke={isFocus ? '#0030FF' : '#CBD5E1'}
                strokeWidth="1.2"
              />
              <text
                x={cx}
                y={128}
                textAnchor="middle"
                fill="#251B63"
                fontSize="11.5"
                fontWeight="700"
              >
                {label}
              </text>
            </g>
          );
        })}

        {/* Connectors Tier 3 -> Tier 4 */}
        <line x1={170} y1={138} x2={108} y2={158} stroke="#0030FF" strokeWidth="1.2" markerEnd="url(#hier-arrow)" />
        <line x1={170} y1={138} x2={258} y2={158} stroke="#FF5A00" strokeWidth="1.4" markerEnd="url(#hier-arrow)" />
        <line x1={335} y1={138} x2={412} y2={158} stroke="#94A3B8" strokeWidth="1.1" markerEnd="url(#hier-arrow)" />
        <line x1={500} y1={138} x2={560} y2={158} stroke="#94A3B8" strokeWidth="1.1" markerEnd="url(#hier-arrow)" />

        {/* Tier 4 */}
        {tiers.tier4.map((label, i) => {
          const xs = [44, 186, 344, 492];
          const ws = [128, 144, 134, 134];
          const isRootCause = i === 1;
          return (
            <g key={label}>
              <rect
                x={xs[i]}
                y={160}
                width={ws[i]}
                height={28}
                rx={5}
                fill={isRootCause ? '#FFF7ED' : '#FFFFFF'}
                stroke={isRootCause ? '#FF5A00' : '#CBD5E1'}
                strokeWidth={isRootCause ? '1.4' : '1.1'}
              />
              <text
                x={xs[i] + ws[i] / 2}
                y={178}
                textAnchor="middle"
                fill={isRootCause ? '#C2410C' : '#334155'}
                fontSize="11"
                fontWeight={isRootCause ? '700' : '600'}
              >
                {label}
              </text>
            </g>
          );
        })}

        <text x="335" y="209" textAnchor="middle" fill="#64748B" fontSize="10.8">
          {diagram.footerNote}
        </text>
      </svg>
    );
  };

  const renderLoop = () => {
    const nodes = diagram.nodes.slice(0, 3);
    const n0 = nodes[0] ?? { step: '01', title: '感知', detail: '人体检测、语音拾音', risk: '听不见 / 听不懂' };
    const n1 = nodes[1] ?? { step: '02', title: '决策', detail: '意图判断、知识库检索', risk: '答不出' };
    const n2 = nodes[2] ?? { step: '03', title: '执行', detail: '播报、转向、引导', risk: '带不到' };

    return (
      <svg
        viewBox="0 0 670 208"
        className="w-full h-auto block"
        role="img"
        aria-label={diagram.figureLabel}
      >
        <defs>
          <marker
            id="loop-arrow-blue"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 8 5 L 0 9 z" fill="#0030FF" />
          </marker>
        </defs>

        {/* Curved loop arrows */}
        <path
          d="M 418 46 Q 510 66 512 118"
          fill="none"
          stroke="#0030FF"
          strokeWidth="1.6"
          markerEnd="url(#loop-arrow-blue)"
        />
        <path
          d="M 426 154 Q 335 174 244 154"
          fill="none"
          stroke="#0030FF"
          strokeWidth="1.6"
          markerEnd="url(#loop-arrow-blue)"
        />
        <path
          d="M 158 118 Q 160 66 252 46"
          fill="none"
          stroke="#0030FF"
          strokeWidth="1.6"
          markerEnd="url(#loop-arrow-blue)"
        />

        {/* Top Node: 感知 */}
        <rect x={255} y={14} width={160} height={50} rx={6} fill="#F4F7FF" stroke="#0030FF" strokeWidth="1.35" />
        <text x={335} y={35} textAnchor="middle" fill="#251B63" fontSize="13" fontWeight="700">
          {n0.step} {n0.title}
        </text>
        <text x={335} y={53} textAnchor="middle" fill="#64748B" fontSize="10.5">
          {n0.detail}
        </text>

        {/* Bottom-Right Node: 决策 */}
        <rect x={430} y={122} width={168} height={50} rx={6} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.3" />
        <text x={514} y={143} textAnchor="middle" fill="#251B63" fontSize="13" fontWeight="700">
          {n1.step} {n1.title}
        </text>
        <text x={514} y={161} textAnchor="middle" fill="#64748B" fontSize="10.5">
          {n1.detail}
        </text>

        {/* Bottom-Left Node: 执行 */}
        <rect x={72} y={122} width={168} height={50} rx={6} fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.3" />
        <text x={156} y={143} textAnchor="middle" fill="#251B63" fontSize="13" fontWeight="700">
          {n2.step} {n2.title}
        </text>
        <text x={156} y={161} textAnchor="middle" fill="#64748B" fontSize="10.5">
          {n2.detail}
        </text>

        {/* Failure callouts in orange */}
        {n0.risk && (
          <text x={160} y={76} textAnchor="middle" fill="#C2410C" fontSize="10.5" fontWeight="600">
            ▸ {n0.risk}
          </text>
        )}
        {n1.risk && (
          <text x={510} y={76} textAnchor="middle" fill="#C2410C" fontSize="10.5" fontWeight="600">
            ▸ {n1.risk}
          </text>
        )}
        {n2.risk && (
          <text x={335} y={182} textAnchor="middle" fill="#C2410C" fontSize="10.5" fontWeight="600">
            ▸ {n2.risk}
          </text>
        )}

        {/* Center insight */}
        <text x={335} y={108} textAnchor="middle" fill="#251B63" fontSize="11" fontWeight="600">
          {diagram.loopCenterText ?? '闭环各段首尾相接，缺一即服务失效'}
        </text>

        <text x="335" y="201" textAnchor="middle" fill="#64748B" fontSize="10.8">
          {diagram.footerNote}
        </text>
      </svg>
    );
  };

  return (
    <figure className="my-2.5 rounded-md border border-slate-200 bg-[#FAFBFD] px-3 pt-2.5 pb-2">
      {diagram.variant === 'snake' && renderSnake()}
      {diagram.variant === 'pipeline' && renderPipeline()}
      {diagram.variant === 'hierarchy' && renderHierarchy()}
      {diagram.variant === 'loop' && renderLoop()}
      <figcaption className="mt-1.5 border-t border-slate-200/70 pt-1.5 text-center text-[11.5px] font-bold text-[#251B63]">
        {diagram.figureLabel}
      </figcaption>
    </figure>
  );
};
