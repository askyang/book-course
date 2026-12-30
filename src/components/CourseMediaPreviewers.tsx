import React, { useEffect, useRef, useState } from 'react';
import {
  Box,
  Cpu,
  Eye,
  Grid3X3,
  Maximize2,
  Minimize2,
  Pause,
  Play,
  RotateCcw,
  RotateCw,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';

export type RobotModelPreset = 'humanoid' | 'wheeled-dual' | 'quadruped' | 'arm';

export interface Model3DAssetMeta {
  filename: string;
  title: string;
  preset: RobotModelPreset;
  dof: string;
  fileSize: string;
  format: string;
  description: string;
}

export interface VideoAssetMeta {
  filename: string;
  title: string;
  durationSec: number;
  resolution: string;
  hardware: string;
  preset: RobotModelPreset;
  chapters: {
    time: number;
    label: string;
    subtitle: string;
    telemetry: string;
  }[];
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Box3D {
  center: Vec3;
  size: Vec3;
  color: string;
  stroke: string;
  partName: string;
}

interface Hotspot3D {
  id: string;
  label: string;
  pos: Vec3;
  spec: string;
  interfaceInfo: string;
  color: string;
}

function getModelGeometry(preset: RobotModelPreset): { boxes: Box3D[]; hotspots: Hotspot3D[] } {
  if (preset === 'wheeled-dual') {
    return {
      boxes: [
        // Omnidirectional wheeled base
        { center: { x: 0, y: -1.12, z: 0 }, size: { x: 1.05, y: 0.28, z: 1.15 }, color: '#E2E8F0', stroke: '#251B63', partName: '全向轮式底盘' },
        { center: { x: 0, y: -0.94, z: 0.42 }, size: { x: 0.36, y: 0.14, z: 0.18 }, color: '#0030FF', stroke: '#251B63', partName: '前向 3D 激光雷达' },
        // Wheels
        { center: { x: -0.56, y: -1.24, z: 0.34 }, size: { x: 0.14, y: 0.22, z: 0.24 }, color: '#334155', stroke: '#0F172A', partName: '左前驱动轮' },
        { center: { x: 0.56, y: -1.24, z: 0.34 }, size: { x: 0.14, y: 0.22, z: 0.24 }, color: '#334155', stroke: '#0F172A', partName: '右前驱动轮' },
        { center: { x: -0.56, y: -1.24, z: -0.34 }, size: { x: 0.14, y: 0.22, z: 0.24 }, color: '#334155', stroke: '#0F172A', partName: '左后驱动轮' },
        { center: { x: 0.56, y: -1.24, z: -0.34 }, size: { x: 0.14, y: 0.22, z: 0.24 }, color: '#334155', stroke: '#0F172A', partName: '右后驱动轮' },
        // Lifting column
        { center: { x: 0, y: -0.45, z: -0.05 }, size: { x: 0.34, y: 1.05, z: 0.34 }, color: '#CBD5E1', stroke: '#251B63', partName: '电动升降立柱' },
        // Upper torso
        { center: { x: 0, y: 0.35, z: 0 }, size: { x: 0.72, y: 0.65, z: 0.44 }, color: '#F8FAFC', stroke: '#251B63', partName: '双臂躯干舱' },
        // Head + RGB-D
        { center: { x: 0, y: 0.92, z: 0.05 }, size: { x: 0.34, y: 0.28, z: 0.3 }, color: '#FFFFFF', stroke: '#251B63', partName: '头部视觉云台' },
        { center: { x: 0, y: 0.93, z: 0.21 }, size: { x: 0.24, y: 0.09, z: 0.05 }, color: '#0030FF', stroke: '#251B63', partName: '双目 RGB-D 模组' },
        // Left Arm
        { center: { x: -0.54, y: 0.42, z: 0.04 }, size: { x: 0.24, y: 0.24, z: 0.24 }, color: '#EEF2FF', stroke: '#0030FF', partName: '左肩关节模组' },
        { center: { x: -0.68, y: 0.06, z: 0.14 }, size: { x: 0.18, y: 0.52, z: 0.18 }, color: '#F8FAFC', stroke: '#251B63', partName: '左大臂连杆' },
        { center: { x: -0.66, y: -0.22, z: 0.44 }, size: { x: 0.15, y: 0.16, z: 0.48 }, color: '#E2E8F0', stroke: '#251B63', partName: '左前臂与腕相机' },
        { center: { x: -0.66, y: -0.22, z: 0.75 }, size: { x: 0.16, y: 0.14, z: 0.16 }, color: '#FF5A00', stroke: '#251B63', partName: '左末端自适应夹爪' },
        // Right Arm
        { center: { x: 0.54, y: 0.42, z: 0.04 }, size: { x: 0.24, y: 0.24, z: 0.24 }, color: '#EEF2FF', stroke: '#0030FF', partName: '右肩关节模组' },
        { center: { x: 0.68, y: 0.06, z: 0.14 }, size: { x: 0.18, y: 0.52, z: 0.18 }, color: '#F8FAFC', stroke: '#251B63', partName: '右大臂连杆' },
        { center: { x: 0.66, y: -0.22, z: 0.44 }, size: { x: 0.15, y: 0.16, z: 0.48 }, color: '#E2E8F0', stroke: '#251B63', partName: '右前臂与腕相机' },
        { center: { x: 0.66, y: -0.22, z: 0.75 }, size: { x: 0.16, y: 0.14, z: 0.16 }, color: '#FF5A00', stroke: '#251B63', partName: '右末端自适应夹爪' },
      ],
      hotspots: [
        { id: 'head', label: '头部深度视觉', pos: { x: 0, y: 0.95, z: 0.24 }, spec: 'RGB-D 1280×720 @ 30Hz · 视角 87°×58°', interfaceInfo: '话题：/camera/head/color/image_raw', color: '#0030FF' },
        { id: 'lift', label: '升降立柱轴', pos: { x: 0, y: -0.42, z: 0.18 }, spec: '行程 0–550 mm · 重复定位 ±0.5 mm', interfaceInfo: '话题：/lift/joint_state', color: '#6832FF' },
        { id: 'wrist', label: '右腕夹爪与力控', pos: { x: 0.66, y: -0.22, z: 0.76 }, spec: '7-DOF 机械臂 + 二指平行夹爪（开度 0–85 mm）', interfaceInfo: '服务：/right_arm/set_gripper', color: '#FF5A00' },
        { id: 'lidar', label: '底盘导航雷达', pos: { x: 0, y: -0.94, z: 0.54 }, spec: '3D LiDAR 20 Hz · Nav2 建图与避障', interfaceInfo: '话题：/scan & /livox/lidar', color: '#0030FF' },
      ],
    };
  }

  if (preset === 'quadruped') {
    return {
      boxes: [
        // Main rugged chassis
        { center: { x: 0, y: 0.08, z: 0 }, size: { x: 0.62, y: 0.28, z: 1.38 }, color: '#F8FAFC', stroke: '#251B63', partName: '四足主控机身' },
        // Top sensor turret (LiDAR + Thermal)
        { center: { x: 0, y: 0.34, z: 0.35 }, size: { x: 0.28, y: 0.22, z: 0.32 }, color: '#0030FF', stroke: '#251B63', partName: '双光云台与激光雷达' },
        { center: { x: 0, y: 0.27, z: -0.25 }, size: { x: 0.44, y: 0.12, z: 0.55 }, color: '#E2E8F0', stroke: '#251B63', partName: '电池快换与算力舱' },
        // Front Left Leg
        { center: { x: -0.38, y: 0.04, z: 0.46 }, size: { x: 0.18, y: 0.22, z: 0.24 }, color: '#EEF2FF', stroke: '#0030FF', partName: '前左髋关节' },
        { center: { x: -0.44, y: -0.34, z: 0.52 }, size: { x: 0.13, y: 0.56, z: 0.14 }, color: '#CBD5E1', stroke: '#251B63', partName: '前左大腿连杆' },
        { center: { x: -0.44, y: -0.86, z: 0.44 }, size: { x: 0.11, y: 0.54, z: 0.12 }, color: '#F8FAFC', stroke: '#251B63', partName: '前左小腿连杆' },
        { center: { x: -0.44, y: -1.16, z: 0.44 }, size: { x: 0.16, y: 0.2, z: 0.22 }, color: '#FF5A00', stroke: '#251B63', partName: '前左轮足末端' },
        // Front Right Leg
        { center: { x: 0.38, y: 0.04, z: 0.46 }, size: { x: 0.18, y: 0.22, z: 0.24 }, color: '#EEF2FF', stroke: '#0030FF', partName: '前右髋关节' },
        { center: { x: 0.44, y: -0.34, z: 0.52 }, size: { x: 0.13, y: 0.56, z: 0.14 }, color: '#CBD5E1', stroke: '#251B63', partName: '前右大腿连杆' },
        { center: { x: 0.44, y: -0.86, z: 0.44 }, size: { x: 0.11, y: 0.54, z: 0.12 }, color: '#F8FAFC', stroke: '#251B63', partName: '前右小腿连杆' },
        { center: { x: 0.44, y: -1.16, z: 0.44 }, size: { x: 0.16, y: 0.2, z: 0.22 }, color: '#FF5A00', stroke: '#251B63', partName: '前右轮足末端' },
        // Rear Left Leg
        { center: { x: -0.38, y: 0.04, z: -0.46 }, size: { x: 0.18, y: 0.22, z: 0.24 }, color: '#EEF2FF', stroke: '#0030FF', partName: '后左髋关节' },
        { center: { x: -0.44, y: -0.34, z: -0.42 }, size: { x: 0.13, y: 0.56, z: 0.14 }, color: '#CBD5E1', stroke: '#251B63', partName: '后左大腿连杆' },
        { center: { x: -0.44, y: -0.86, z: -0.5 }, size: { x: 0.11, y: 0.54, z: 0.12 }, color: '#F8FAFC', stroke: '#251B63', partName: '后左小腿连杆' },
        { center: { x: -0.44, y: -1.16, z: -0.5 }, size: { x: 0.16, y: 0.2, z: 0.22 }, color: '#FF5A00', stroke: '#251B63', partName: '后左轮足末端' },
        // Rear Right Leg
        { center: { x: 0.38, y: 0.04, z: -0.46 }, size: { x: 0.18, y: 0.22, z: 0.24 }, color: '#EEF2FF', stroke: '#0030FF', partName: '后右髋关节' },
        { center: { x: 0.44, y: -0.34, z: -0.42 }, size: { x: 0.13, y: 0.56, z: 0.14 }, color: '#CBD5E1', stroke: '#251B63', partName: '后右大腿连杆' },
        { center: { x: 0.44, y: -0.86, z: -0.5 }, size: { x: 0.11, y: 0.54, z: 0.12 }, color: '#F8FAFC', stroke: '#251B63', partName: '后右小腿连杆' },
        { center: { x: 0.44, y: -1.16, z: -0.5 }, size: { x: 0.16, y: 0.2, z: 0.22 }, color: '#FF5A00', stroke: '#251B63', partName: '后右轮足末端' },
      ],
      hotspots: [
        { id: 'turret', label: '机载雷达与双光云台', pos: { x: 0, y: 0.44, z: 0.35 }, spec: '3D 激光雷达 + 热成像/可见光双光检测', interfaceInfo: '话题：/points_raw & /thermal/image', color: '#0030FF' },
        { id: 'hip', label: '高扭矩髋关节模组', pos: { x: 0.42, y: 0.04, z: 0.48 }, spec: '12–16 DOF 关节群 · 力矩/编码器闭环 500 Hz', interfaceInfo: '话题：/leg_joint_states', color: '#6832FF' },
        { id: 'foot', label: '轮足复合末端执行器', pos: { x: 0.44, y: -1.16, z: 0.46 }, spec: '平地轮行 / 台阶越障自适应切换 · 触地力反馈', interfaceInfo: '话题：/foot_contact_force', color: '#FF5A00' },
        { id: 'imu', label: '机身 IMU 与供电舱', pos: { x: 0, y: 0.25, z: -0.25 }, spec: '九轴高频 IMU 400 Hz · IP66 工业级防护', interfaceInfo: '话题：/imu/data & /battery_state', color: '#0030FF' },
      ],
    };
  }

  if (preset === 'arm') {
    return {
      boxes: [
        // Mounting Base
        { center: { x: 0, y: -1.08, z: 0 }, size: { x: 0.76, y: 0.22, z: 0.76 }, color: '#CBD5E1', stroke: '#251B63', partName: '机械臂安装底座' },
        // J1 Waist
        { center: { x: 0, y: -0.82, z: 0 }, size: { x: 0.36, y: 0.32, z: 0.36 }, color: '#EEF2FF', stroke: '#0030FF', partName: 'J1 基座回转关节' },
        // J2 Shoulder + Upper Arm
        { center: { x: 0, y: -0.52, z: 0.08 }, size: { x: 0.28, y: 0.28, z: 0.32 }, color: '#F8FAFC', stroke: '#251B63', partName: 'J2 肩部俯仰关节' },
        { center: { x: 0, y: -0.02, z: 0.04 }, size: { x: 0.2, y: 0.82, z: 0.2 }, color: '#FFFFFF', stroke: '#251B63', partName: '大臂连杆' },
        // J3 Elbow
        { center: { x: 0, y: 0.46, z: 0.04 }, size: { x: 0.25, y: 0.25, z: 0.28 }, color: '#EEF2FF', stroke: '#0030FF', partName: 'J3 肘部关节' },
        // Forearm + J4
        { center: { x: 0, y: 0.56, z: 0.44 }, size: { x: 0.17, y: 0.17, z: 0.66 }, color: '#FFFFFF', stroke: '#251B63', partName: 'J4 前臂旋转连杆' },
        // J5/J6 Wrist
        { center: { x: 0, y: 0.52, z: 0.86 }, size: { x: 0.2, y: 0.22, z: 0.22 }, color: '#EEF2FF', stroke: '#6832FF', partName: 'J5/J6 腕部与六维力' },
        // D435 Eye-in-Hand Camera
        { center: { x: 0, y: 0.68, z: 0.96 }, size: { x: 0.18, y: 0.08, z: 0.08 }, color: '#0030FF', stroke: '#251B63', partName: '腕部 D435 深度相机' },
        // Gripper
        { center: { x: 0, y: 0.34, z: 1.02 }, size: { x: 0.2, y: 0.24, z: 0.18 }, color: '#FF5A00', stroke: '#251B63', partName: '二指电动夹爪' },
      ],
      hotspots: [
        { id: 'j1', label: 'J1 基座回转轴', pos: { x: 0, y: -0.82, z: 0.2 }, spec: '行程 ±178° · 谐波减速器 + 绝对值编码器', interfaceInfo: '接口：rm_get_joint_degree()', color: '#0030FF' },
        { id: 'j3', label: 'J3 肘部关节', pos: { x: 0, y: 0.46, z: 0.18 }, spec: '行程 ±136° · 重复定位精度 ±0.05 mm', interfaceInfo: '话题：/rm_driver/joint_states', color: '#6832FF' },
        { id: 'cam', label: 'D435 眼在手上相机', pos: { x: 0, y: 0.72, z: 0.98 }, spec: '手眼标定外参 T_ee_cam · 视觉抓取伺服', interfaceInfo: '话题：/camera/aligned_depth_to_color', color: '#0030FF' },
        { id: 'gripper', label: '末端二指夹爪', pos: { x: 0, y: 0.32, z: 1.1 }, spec: '力控夹持 5–60 N · 485 末端供电接口', interfaceInfo: '服务：/rm_driver/set_gripper_pick', color: '#FF5A00' },
      ],
    };
  }

  // Default: 'humanoid' (Kuavo 5 / Walker S2 / Roban2 / 灵犀 X2)
  return {
    boxes: [
      // Head + stereo visor
      { center: { x: 0, y: 1.14, z: 0.02 }, size: { x: 0.34, y: 0.34, z: 0.32 }, color: '#FFFFFF', stroke: '#251B63', partName: '头部感知舱' },
      { center: { x: 0, y: 1.15, z: 0.19 }, size: { x: 0.28, y: 0.11, z: 0.05 }, color: '#0030FF', stroke: '#251B63', partName: '双目 RGB-D 视觉模组' },
      // Neck
      { center: { x: 0, y: 0.92, z: 0 }, size: { x: 0.14, y: 0.12, z: 0.14 }, color: '#CBD5E1', stroke: '#251B63', partName: '2-DOF 颈部关节' },
      // Upper Torso + Chest Core
      { center: { x: 0, y: 0.48, z: 0 }, size: { x: 0.68, y: 0.74, z: 0.38 }, color: '#F8FAFC', stroke: '#251B63', partName: '躯干主控与电池舱' },
      { center: { x: 0, y: 0.56, z: 0.2 }, size: { x: 0.24, y: 0.22, z: 0.05 }, color: '#EEF2FF', stroke: '#0030FF', partName: '胸部急停与状态面板' },
      // Waist / Pelvis
      { center: { x: 0, y: -0.02, z: 0 }, size: { x: 0.52, y: 0.24, z: 0.34 }, color: '#E2E8F0', stroke: '#251B63', partName: '腰部回转与骨盆模组' },
      // Left Arm
      { center: { x: -0.46, y: 0.68, z: 0 }, size: { x: 0.22, y: 0.22, z: 0.22 }, color: '#EEF2FF', stroke: '#0030FF', partName: '左肩 3-DOF 关节' },
      { center: { x: -0.5, y: 0.32, z: 0.02 }, size: { x: 0.16, y: 0.48, z: 0.16 }, color: '#FFFFFF', stroke: '#251B63', partName: '左大臂' },
      { center: { x: -0.5, y: -0.1, z: 0.12 }, size: { x: 0.14, y: 0.42, z: 0.15 }, color: '#E2E8F0', stroke: '#251B63', partName: '左小臂' },
      { center: { x: -0.5, y: -0.36, z: 0.18 }, size: { x: 0.14, y: 0.16, z: 0.16 }, color: '#FF5A00', stroke: '#251B63', partName: '左灵巧手' },
      // Right Arm
      { center: { x: 0.46, y: 0.68, z: 0 }, size: { x: 0.22, y: 0.22, z: 0.22 }, color: '#EEF2FF', stroke: '#0030FF', partName: '右肩 3-DOF 关节' },
      { center: { x: 0.5, y: 0.32, z: 0.02 }, size: { x: 0.16, y: 0.48, z: 0.16 }, color: '#FFFFFF', stroke: '#251B63', partName: '右大臂' },
      { center: { x: 0.5, y: -0.1, z: 0.12 }, size: { x: 0.14, y: 0.42, z: 0.15 }, color: '#E2E8F0', stroke: '#251B63', partName: '右小臂' },
      { center: { x: 0.5, y: -0.36, z: 0.18 }, size: { x: 0.14, y: 0.16, z: 0.16 }, color: '#FF5A00', stroke: '#251B63', partName: '右灵巧手' },
      // Left Leg
      { center: { x: -0.18, y: -0.44, z: 0 }, size: { x: 0.2, y: 0.58, z: 0.22 }, color: '#F8FAFC', stroke: '#251B63', partName: '左大腿与髋关节' },
      { center: { x: -0.18, y: -0.96, z: -0.02 }, size: { x: 0.17, y: 0.5, z: 0.19 }, color: '#CBD5E1', stroke: '#251B63', partName: '左小腿与膝关节' },
      { center: { x: -0.18, y: -1.26, z: 0.08 }, size: { x: 0.2, y: 0.1, z: 0.38 }, color: '#334155', stroke: '#0F172A', partName: '左足底力控足板' },
      // Right Leg
      { center: { x: 0.18, y: -0.44, z: 0 }, size: { x: 0.2, y: 0.58, z: 0.22 }, color: '#F8FAFC', stroke: '#251B63', partName: '右大腿与髋关节' },
      { center: { x: 0.18, y: -0.96, z: -0.02 }, size: { x: 0.17, y: 0.5, z: 0.19 }, color: '#CBD5E1', stroke: '#251B63', partName: '右小腿与膝关节' },
      { center: { x: 0.18, y: -1.26, z: 0.08 }, size: { x: 0.2, y: 0.1, z: 0.38 }, color: '#334155', stroke: '#0F172A', partName: '右足底力控足板' },
    ],
    hotspots: [
      { id: 'head', label: '头部双目 RGB-D', pos: { x: 0, y: 1.15, z: 0.24 }, spec: '头部 2-DOF 云台 + 深度相机 + 麦克风阵列', interfaceInfo: '话题：/head_camera/color/image_raw', color: '#0030FF' },
      { id: 'shoulder', label: '肩肘 7-DOF 机械臂', pos: { x: 0.48, y: 0.68, z: 0.12 }, spec: '谐波减速器 + 双编码器 · 位置/力矩混合控制', interfaceInfo: '话题：/kuavo_arm_states', color: '#6832FF' },
      { id: 'hand', label: '末端五指灵巧手', pos: { x: 0.5, y: -0.36, z: 0.26 }, spec: '6 主动自由度 · 触觉与电流闭环抓取', interfaceInfo: '服务：/dexterous_hand/set_pose', color: '#FF5A00' },
      { id: 'hip', label: '下肢 12-DOF 运控腿', pos: { x: 0.18, y: -0.7, z: 0.14 }, spec: '高爆发行星关节 · 500 Hz 全身 MPC 平衡', interfaceInfo: '话题：/sensors_data_raw & /imu', color: '#0030FF' },
    ],
  };
}

function rotatePoint(p: Vec3, yaw: number, pitch: number): Vec3 {
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);
  const cp = Math.cos(pitch);
  const sp = Math.sin(pitch);

  // Yaw around Y
  const x1 = p.x * cy - p.z * sy;
  const z1 = p.x * sy + p.z * cy;
  const y1 = p.y;

  // Pitch around X
  const y2 = y1 * cp - z1 * sp;
  const z2 = y1 * sp + z1 * cp;
  return { x: x1, y: y2, z: z2 };
}

function shadeHex(hex: string, factor: number): string {
  const clean = hex.replace('#', '');
  const r = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(0, 2), 16) * factor)));
  const g = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(2, 4), 16) * factor)));
  const b = Math.min(255, Math.max(0, Math.round(parseInt(clean.slice(4, 6), 16) * factor)));
  return `rgb(${r}, ${g}, ${b})`;
}

export const Interactive3DModelViewer: React.FC<{ model: Model3DAssetMeta }> = ({ model }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [yaw, setYaw] = useState(0.55);
  const [pitch, setPitch] = useState(0.24);
  const [zoom, setZoom] = useState(1.0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [wireframe, setWireframe] = useState(false);
  const [showHotspots, setShowHotspots] = useState(true);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  const draggingRef = useRef(false);
  const lastPosRef = useRef({ x: 0, y: 0 });
  const projectedHotspotsRef = useRef<Array<{ id: string; x: number; y: number }>>([]);

  const geom = React.useMemo(() => getModelGeometry(model.preset), [model.preset]);
  const activeHotspot = geom.hotspots.find((h) => h.id === activeHotspotId) ?? geom.hotspots[0];

  // Reset hotspot when switching model
  useEffect(() => {
    setActiveHotspotId(geom.hotspots[0]?.id ?? null);
  }, [geom]);

  // Smooth auto-rotation loop
  useEffect(() => {
    if (!autoRotate) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      if (!draggingRef.current) {
        setYaw((prev) => prev + dt * 0.45);
      }
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoRotate]);

  // Render 3D scene to Canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (canvas.width !== Math.floor(width * dpr) || canvas.height !== Math.floor(height * dpr)) {
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Light technical studio backdrop
    const grad = ctx.createRadialGradient(width * 0.5, height * 0.45, 30, width * 0.5, height * 0.5, width * 0.72);
    grad.addColorStop(0, '#FFFFFF');
    grad.addColorStop(0.65, '#F4F6FD');
    grad.addColorStop(1, '#E8EEFA');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const fov = Math.min(width, height) * 0.85 * zoom;
    const camDist = 4.6;
    const cx = width * 0.5;
    const cy = height * 0.52;

    const project = (p: Vec3) => {
      const r = rotatePoint(p, yaw, pitch);
      const z = r.z + camDist;
      const scale = fov / Math.max(0.5, z);
      return {
        x: cx + r.x * scale,
        y: cy - r.y * scale,
        z,
      };
    };

    // Draw reference floor grid at y = -1.32
    ctx.strokeStyle = 'rgba(0, 48, 255, 0.09)';
    ctx.lineWidth = 1;
    const gridN = 5;
    const step = 0.5;
    const floorY = -1.32;
    for (let i = -gridN; i <= gridN; i++) {
      const a = project({ x: i * step, y: floorY, z: -gridN * step });
      const b = project({ x: i * step, y: floorY, z: gridN * step });
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();

      const c = project({ x: -gridN * step, y: floorY, z: i * step });
      const d = project({ x: gridN * step, y: floorY, z: i * step });
      ctx.beginPath();
      ctx.moveTo(c.x, c.y);
      ctx.lineTo(d.x, d.y);
      ctx.stroke();
    }

    // Build all cube faces & depth sort
    interface FaceDraw {
      pts: { x: number; y: number }[];
      depth: number;
      fill: string;
      stroke: string;
    }

    const faceIndices = [
      [0, 1, 2, 3], // front
      [4, 5, 6, 7], // back
      [0, 1, 5, 4], // top
      [2, 3, 7, 6], // bottom
      [1, 2, 6, 5], // right
      [0, 3, 7, 4], // left
    ];
    const lightDir = { x: 0.45, y: 0.72, z: 0.55 };

    const faces: FaceDraw[] = [];
    for (const box of geom.boxes) {
      const hx = box.size.x / 2;
      const hy = box.size.y / 2;
      const hz = box.size.z / 2;
      const localCorners: Vec3[] = [
        { x: box.center.x - hx, y: box.center.y + hy, z: box.center.z + hz },
        { x: box.center.x + hx, y: box.center.y + hy, z: box.center.z + hz },
        { x: box.center.x + hx, y: box.center.y - hy, z: box.center.z + hz },
        { x: box.center.x - hx, y: box.center.y - hy, z: box.center.z + hz },
        { x: box.center.x - hx, y: box.center.y + hy, z: box.center.z - hz },
        { x: box.center.x + hx, y: box.center.y + hy, z: box.center.z - hz },
        { x: box.center.x + hx, y: box.center.y - hy, z: box.center.z - hz },
        { x: box.center.x - hx, y: box.center.y - hy, z: box.center.z - hz },
      ];
      const rotCorners = localCorners.map((c) => rotatePoint(c, yaw, pitch));
      const projCorners = rotCorners.map((r) => {
        const z = r.z + camDist;
        const s = fov / Math.max(0.5, z);
        return { x: cx + r.x * s, y: cy - r.y * s, z };
      });

      for (const idx of faceIndices) {
        const p0 = rotCorners[idx[0]];
        const p1 = rotCorners[idx[1]];
        const p2 = rotCorners[idx[2]];
        // Normal for simple Lambertian lighting
        const ux = p1.x - p0.x;
        const uy = p1.y - p0.y;
        const uz = p1.z - p0.z;
        const vx = p2.x - p0.x;
        const vy = p2.y - p0.y;
        const vz = p2.z - p0.z;
        const nx = uy * vz - uz * vy;
        const ny = uz * vx - ux * vz;
        const nz = ux * vy - uy * vx;
        const nLen = Math.hypot(nx, ny, nz) || 1;
        const ndotl = Math.abs((nx * lightDir.x + ny * lightDir.y + nz * lightDir.z) / nLen);
        const shade = 0.72 + ndotl * 0.28;

        const depth = (projCorners[idx[0]].z + projCorners[idx[1]].z + projCorners[idx[2]].z + projCorners[idx[3]].z) / 4;
        faces.push({
          pts: idx.map((k) => ({ x: projCorners[k].x, y: projCorners[k].y })),
          depth,
          fill: shadeHex(box.color, shade),
          stroke: box.stroke,
        });
      }
    }

    faces.sort((a, b) => b.depth - a.depth);

    for (const f of faces) {
      ctx.beginPath();
      ctx.moveTo(f.pts[0].x, f.pts[0].y);
      for (let i = 1; i < f.pts.length; i++) ctx.lineTo(f.pts[i].x, f.pts[i].y);
      ctx.closePath();

      if (wireframe) {
        ctx.fillStyle = 'rgba(0, 48, 255, 0.05)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(0, 48, 255, 0.65)';
        ctx.lineWidth = 1;
        ctx.stroke();
      } else {
        ctx.fillStyle = f.fill;
        ctx.fill();
        ctx.strokeStyle = 'rgba(37, 27, 99, 0.32)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    // Draw interactive joint/sensor hotspots
    const nextProjected: Array<{ id: string; x: number; y: number }> = [];
    if (showHotspots) {
      for (const h of geom.hotspots) {
        const pt = project(h.pos);
        nextProjected.push({ id: h.id, x: pt.x, y: pt.y });
        const isSelected = activeHotspot?.id === h.id;

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isSelected ? 12 : 8, 0, Math.PI * 2);
        ctx.fillStyle = isSelected ? 'rgba(0, 48, 255, 0.22)' : 'rgba(255, 255, 255, 0.85)';
        ctx.fill();

        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isSelected ? 6 : 4.5, 0, Math.PI * 2);
        ctx.fillStyle = h.color;
        ctx.fill();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }
    projectedHotspotsRef.current = nextProjected;

    // Draw XYZ orientation triad bottom-left
    const origin = { x: 46, y: height - 42 };
    const axes: Array<{ v: Vec3; label: string; color: string }> = [
      { v: { x: 1, y: 0, z: 0 }, label: 'X', color: '#EF4444' },
      { v: { x: 0, y: 1, z: 0 }, label: 'Y', color: '#10B981' },
      { v: { x: 0, y: 0, z: 1 }, label: 'Z', color: '#0030FF' },
    ];
    for (const ax of axes) {
      const r = rotatePoint(ax.v, yaw, pitch);
      const ex = origin.x + r.x * 24;
      const ey = origin.y - r.y * 24;
      ctx.beginPath();
      ctx.moveTo(origin.x, origin.y);
      ctx.lineTo(ex, ey);
      ctx.strokeStyle = ax.color;
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.fillStyle = ax.color;
      ctx.font = '600 10px "IBM Plex Mono", monospace';
      ctx.fillText(ax.label, ex + 4, ey + 3);
    }

    ctx.restore();
  }, [geom, yaw, pitch, zoom, wireframe, showHotspots, activeHotspot]);

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = e.clientX - rect.left;
    const py = e.clientY - rect.top;

    // Check if clicked a hotspot
    for (const hs of projectedHotspotsRef.current) {
      if (Math.hypot(hs.x - px, hs.y - py) <= 16) {
        setActiveHotspotId(hs.id);
        return;
      }
    }

    draggingRef.current = true;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastPosRef.current.x;
    const dy = e.clientY - lastPosRef.current.y;
    lastPosRef.current = { x: e.clientX, y: e.clientY };
    setYaw((prev) => prev + dx * 0.01);
    setPitch((prev) => Math.max(-0.9, Math.min(1.1, prev + dy * 0.008)));
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if pointer wasn't captured
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-[#F4F6FD]">
        {/* Top Overlay Controls */}
        <div className="absolute top-3 left-3 right-3 z-10 flex flex-wrap items-center justify-between gap-2 pointer-events-none">
          <div className="pointer-events-auto inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white/95 px-3 py-1.5 text-xs shadow-2xs backdrop-blur-xs">
            <Box className="h-3.5 w-3.5 text-[#0030FF]" />
            <span className="font-code font-semibold text-[#251B63]">{model.filename}</span>
            <span className="text-slate-300">|</span>
            <span className="text-slate-500">{model.dof}</span>
          </div>

          <div className="pointer-events-auto flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white/95 p-1 shadow-2xs backdrop-blur-xs">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium cursor-pointer ${
                autoRotate ? 'bg-[#EEF2FF] text-[#0030FF]' : 'text-slate-600 hover:bg-slate-100'
              }`}
              title="自动旋转"
            >
              <RotateCw className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">自动旋转</span>
            </button>
            <button
              type="button"
              onClick={() => setWireframe((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium cursor-pointer ${
                wireframe ? 'bg-[#EEF2FF] text-[#0030FF]' : 'text-slate-600 hover:bg-slate-100'
              }`}
              title="线框拓扑模式"
            >
              <Grid3X3 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">线框</span>
            </button>
            <button
              type="button"
              onClick={() => setShowHotspots((v) => !v)}
              className={`inline-flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium cursor-pointer ${
                showHotspots ? 'bg-[#EEF2FF] text-[#0030FF]' : 'text-slate-600 hover:bg-slate-100'
              }`}
              title="关节点标注"
            >
              <Eye className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">关节标注</span>
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(1.5, +(z + 0.15).toFixed(2)))}
              className="rounded-md p-1 text-slate-600 hover:bg-slate-100 cursor-pointer"
              title="放大"
            >
              <ZoomIn className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0.65, +(z - 0.15).toFixed(2)))}
              className="rounded-md p-1 text-slate-600 hover:bg-slate-100 cursor-pointer"
              title="缩小"
            >
              <ZoomOut className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => {
                setYaw(0.55);
                setPitch(0.24);
                setZoom(1.0);
              }}
              className="rounded-md p-1 text-slate-600 hover:bg-slate-100 cursor-pointer"
              title="复位视角"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {/* 3D Interactive Canvas Stage */}
        <canvas
          ref={canvasRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          className="h-[420px] sm:h-[460px] w-full cursor-grab active:cursor-grabbing block touch-none"
        />

        {/* Bottom Drag Hint */}
        <div className="absolute bottom-3 right-3 rounded-md border border-slate-200/80 bg-white/90 px-2.5 py-1 text-[11px] text-slate-500 backdrop-blur-xs">
          左键拖拽 360° 旋转 · 点击圆点查看关节与接口参数
        </div>
      </div>

      {/* Clickable Joint & Sensor Inspector */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-12">
        <div className="md:col-span-5 rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-[#251B63] mb-2.5 flex items-center gap-1.5">
            <Cpu className="h-3.5 w-3.5 text-[#0030FF]" />
            模型关键关节与传感器节点
          </div>
          <div className="space-y-1.5">
            {geom.hotspots.map((h) => {
              const active = activeHotspot?.id === h.id;
              return (
                <button
                  key={h.id}
                  type="button"
                  onClick={() => setActiveHotspotId(h.id)}
                  className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-xs transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#EEF2FF] font-semibold text-[#0030FF] ring-1 ring-[#0030FF]/20'
                      : 'bg-[#F8FAFC] text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: h.color }} />
                    {h.label}
                  </span>
                  <span className="font-code text-[10px] text-slate-400">检视 →</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="md:col-span-7 rounded-xl border border-slate-200 bg-white p-4 flex flex-col justify-between">
          {activeHotspot && (
            <div>
              <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: activeHotspot.color }} />
                  <h4 className="text-sm font-bold text-[#251B63]">{activeHotspot.label}</h4>
                </div>
                <span className="font-code text-[11px] text-[#0030FF]">URDF / GLB 节点</span>
              </div>
              <p className="mt-3 text-xs leading-6 text-slate-700">
                <strong className="text-[#251B63]">机械与传感参数：</strong>
                {activeHotspot.spec}
              </p>
              <div className="mt-2.5 rounded-lg border border-slate-200 bg-[#F7F8FC] px-3 py-2 font-code text-[11px] text-[#251B63]">
                {activeHotspot.interfaceInfo}
              </div>
            </div>
          )}

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-[11px] text-slate-500">
            <span>{model.description}</span>
            <span className="font-code text-slate-400">
              {model.format} · {model.fileSize}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

function formatTime(sec: number): string {
  const s = Math.max(0, Math.floor(sec));
  const mm = Math.floor(s / 60);
  const ss = s % 60;
  return `${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`;
}

export const InteractiveVideoPreviewer: React.FC<{ video: VideoAssetMeta }> = ({ video }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [currentTime, setCurrentTime] = useState(0);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);
  const [muted, setMuted] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);

  // Reset playback on video change
  useEffect(() => {
    setCurrentTime(0);
    setIsPlaying(true);
  }, [video.filename]);

  // Playback timer
  useEffect(() => {
    if (!isPlaying) return;
    let rafId = 0;
    let lastTs = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(0.1, (now - lastTs) / 1000);
      lastTs = now;
      setCurrentTime((prev) => {
        const next = prev + dt * speed;
        return next >= video.durationSec ? 0 : next;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPlaying, speed, video.durationSec]);

  // Determine active chapter cue
  let activeChapterIdx = 0;
  for (let i = 0; i < video.chapters.length; i++) {
    if (currentTime >= video.chapters[i].time) activeChapterIdx = i;
  }
  const activeChapter = video.chapters[activeChapterIdx] ?? video.chapters[0];

  // Draw crisp live-animated instructional video frame
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
    }

    ctx.save();
    ctx.scale(dpr, dpr);

    // Rich dark-navy studio training room video feed backdrop
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#13163B');
    bg.addColorStop(0.55, '#1B225B');
    bg.addColorStop(1, '#101533');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // Subtle perspective grid on training bay floor
    ctx.strokeStyle = 'rgba(104, 150, 255, 0.14)';
    ctx.lineWidth = 1;
    const horizonY = h * 0.62;
    for (let i = -8; i <= 8; i++) {
      ctx.beginPath();
      ctx.moveTo(w * 0.5 + i * 28, horizonY);
      ctx.lineTo(w * 0.5 + i * 95, h);
      ctx.stroke();
    }
    for (let j = 0; j < 6; j++) {
      const y = horizonY + Math.pow(j / 5, 1.5) * (h - horizonY);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    // Animated robot silhouette + live joint motion based on playback time
    const t = currentTime;
    const cx = w * 0.36;
    const cy = h * 0.48;
    const armSwing = Math.sin(t * 1.8) * 18;
    const pulse = 0.5 + 0.5 * Math.sin(t * 4);

    // Safety perimeter ring on floor
    ctx.beginPath();
    ctx.ellipse(cx, h * 0.72, 118, 30, 0, 0, Math.PI * 2);
    ctx.strokeStyle = activeChapterIdx === 3 ? 'rgba(255, 90, 0, 0.75)' : 'rgba(0, 178, 255, 0.55)';
    ctx.lineWidth = 2;
    ctx.setLineDash([6, 4]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Stylized technical robot rig
    ctx.strokeStyle = '#93C5FD';
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.lineWidth = 2;
    // Torso
    ctx.beginPath();
    ctx.roundRect(cx - 32, cy - 36, 64, 78, 8);
    ctx.fill();
    ctx.stroke();
    // Head
    ctx.beginPath();
    ctx.roundRect(cx - 18, cy - 72, 36, 28, 6);
    ctx.fill();
    ctx.stroke();
    // Visor
    ctx.fillStyle = '#00D2FF';
    ctx.fillRect(cx - 12, cy - 63, 24, 7);
    // Arms
    ctx.strokeStyle = '#E0E7FF';
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx - 34, cy - 22);
    ctx.lineTo(cx - 58, cy + 12 + armSwing * 0.4);
    ctx.lineTo(cx - 46, cy + 36 + armSwing * 0.8);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx + 34, cy - 22);
    ctx.lineTo(cx + 62, cy + 8 - armSwing * 0.5);
    ctx.lineTo(cx + 76, cy - 8 - armSwing);
    ctx.stroke();

    // Active joint status dot
    ctx.beginPath();
    ctx.arc(cx + 76, cy - 8 - armSwing, 5 + pulse * 2.5, 0, Math.PI * 2);
    ctx.fillStyle = activeChapterIdx === 3 ? '#FF5A00' : '#38BDF8';
    ctx.fill();

    // Legs / Base
    ctx.strokeStyle = '#93C5FD';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx - 14, cy + 44);
    ctx.lineTo(cx - 18, cy + 102);
    ctx.moveTo(cx + 14, cy + 44);
    ctx.lineTo(cx + 18, cy + 102);
    ctx.stroke();

    // Right side: Live Telemetry Waveform Card inside video feed
    const cardX = w * 0.56;
    const cardY = h * 0.16;
    const cardW = Math.min(w * 0.39, 310);
    const cardH = h * 0.54;

    ctx.fillStyle = 'rgba(15, 23, 52, 0.76)';
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(cardX, cardY, cardW, cardH, 10);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#60A5FA';
    ctx.font = '600 11px "IBM Plex Mono", monospace';
    ctx.fillText(`STEP 0${activeChapterIdx + 1} · LIVE TELEMETRY`, cardX + 14, cardY + 24);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '600 13px "Noto Sans SC", sans-serif';
    ctx.fillText(activeChapter.label, cardX + 14, cardY + 46);

    ctx.fillStyle = '#CBD5E1';
    ctx.font = '400 11px "IBM Plex Mono", monospace';
    ctx.fillText(activeChapter.telemetry, cardX + 14, cardY + 68);

    // Live joint encoder waveform
    const waveY = cardY + cardH * 0.62;
    const waveW = cardW - 28;
    ctx.strokeStyle = '#38BDF8';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    for (let x = 0; x <= waveW; x += 4) {
      const y = waveY + Math.sin(x * 0.055 + t * 4.5) * 16 + Math.cos(x * 0.025 - t * 2.2) * 8;
      if (x === 0) ctx.moveTo(cardX + 14 + x, y);
      else ctx.lineTo(cardX + 14 + x, y);
    }
    ctx.stroke();

    ctx.strokeStyle = '#FF5A00';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let x = 0; x <= waveW; x += 4) {
      const y = waveY + Math.cos(x * 0.045 + t * 3.1) * 12;
      if (x === 0) ctx.moveTo(cardX + 14 + x, y);
      else ctx.lineTo(cardX + 14 + x, y);
    }
    ctx.stroke();

    // Top-left REC & Hardware HUD
    ctx.fillStyle = 'rgba(15, 23, 52, 0.72)';
    ctx.beginPath();
    ctx.roundRect(14, 14, 240, 28, 6);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(28, 28, 4, 0, Math.PI * 2);
    ctx.fillStyle = isPlaying ? '#FF5A00' : '#94A3B8';
    ctx.fill();
    ctx.fillStyle = '#F8FAFC';
    ctx.font = '500 11px "IBM Plex Mono", monospace';
    ctx.fillText(`${video.resolution} · ${video.hardware.slice(0, 18)}`, 40, 32);

    ctx.restore();
  }, [currentTime, isPlaying, activeChapterIdx, activeChapter, video]);

  const progressPct = Math.min(100, (currentTime / Math.max(1, video.durationSec)) * 100);

  return (
    <div className={fullscreen ? 'fixed inset-0 z-50 bg-slate-950 p-4 sm:p-8 flex flex-col justify-center' : 'space-y-4'}>
      <div className={`overflow-hidden rounded-xl border border-slate-200 bg-[#0F132E] shadow-sm ${fullscreen ? 'max-w-5xl w-full mx-auto' : ''}`}>
        {/* Video Canvas Viewport */}
        <div className="relative aspect-[16/9] w-full bg-[#0F132E]">
          <canvas
            ref={canvasRef}
            onClick={() => setIsPlaying((p) => !p)}
            className="h-full w-full block cursor-pointer"
          />

          {/* Subtitle Overlay */}
          <div className="pointer-events-none absolute inset-x-4 bottom-4 flex justify-center">
            <div className="max-w-2xl rounded-lg bg-slate-950/75 px-4 py-2 text-center text-xs sm:text-sm text-white backdrop-blur-xs border border-white/10">
              {activeChapter.subtitle}
            </div>
          </div>

          {/* Center Play indicator when paused */}
          {!isPlaying && (
            <button
              type="button"
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#0030FF]/90 text-white shadow-lg hover:bg-[#0030FF] cursor-pointer"
              aria-label="播放演示视频"
            >
              <Play className="h-6 w-6 ml-0.5" />
            </button>
          )}
        </div>

        {/* Player Controls Bar */}
        <div className="bg-[#151A3D] px-4 py-3 text-white space-y-2.5">
          {/* Scrubbing Progress Bar with Chapter Ticks */}
          <div
            className="relative h-2 w-full rounded-full bg-white/15 cursor-pointer group"
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
              setCurrentTime(ratio * video.durationSec);
            }}
          >
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#0030FF] via-[#6832FF] to-[#FF5A00]"
              style={{ width: `${progressPct}%` }}
            />
            {video.chapters.map((ch) => (
              <div
                key={ch.time}
                className="absolute top-0 h-2 w-0.5 bg-white/75"
                style={{ left: `${(ch.time / video.durationSec) * 100}%` }}
                title={`${formatTime(ch.time)} ${ch.label}`}
              />
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setIsPlaying((p) => !p)}
                className="rounded-md bg-white/10 p-1.5 hover:bg-white/20 cursor-pointer"
                aria-label={isPlaying ? '暂停' : '播放'}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setCurrentTime((t) => Math.max(0, t - 10))}
                className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 cursor-pointer"
                title="快退 10 秒"
              >
                <SkipBack className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setCurrentTime((t) => Math.min(video.durationSec - 1, t + 10))}
                className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 cursor-pointer"
                title="快进 10 秒"
              >
                <SkipForward className="h-3.5 w-3.5" />
              </button>
              <span className="font-code text-[11px] text-slate-300 tabular-nums ml-1">
                {formatTime(currentTime)} / {formatTime(video.durationSec)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSpeed((s) => (s === 1 ? 1.5 : s === 1.5 ? 2 : 1))}
                className="rounded-md bg-white/10 px-2 py-1 font-code text-[11px] hover:bg-white/20 cursor-pointer"
              >
                {speed.toFixed(1)}x
              </button>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 cursor-pointer"
                aria-label="静音切换"
              >
                {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setFullscreen((f) => !f)}
                className="rounded-md p-1.5 text-slate-300 hover:bg-white/10 cursor-pointer"
                aria-label="全屏切换"
              >
                {fullscreen ? <Minimize2 className="h-3.5 w-3.5" /> : <Maximize2 className="h-3.5 w-3.5" />}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Clickable Chapter Cue Points */}
      {!fullscreen && (
        <div className="rounded-xl border border-slate-200 bg-white p-4">
          <div className="text-xs font-semibold text-[#251B63] mb-2.5">
            实操演示关键节点（点击即可跳转对应操作阶段）
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2">
            {video.chapters.map((ch, idx) => {
              const active = idx === activeChapterIdx;
              return (
                <button
                  key={ch.time}
                  type="button"
                  onClick={() => {
                    setCurrentTime(ch.time);
                    setIsPlaying(true);
                  }}
                  className={`rounded-lg border p-2.5 text-left transition-colors cursor-pointer ${
                    active
                      ? 'border-[#0030FF] bg-[#EEF2FF]/75'
                      : 'border-slate-200 bg-[#FAFBFD] hover:border-[#0030FF]/35'
                  }`}
                >
                  <div className="font-code text-[10px] font-semibold text-[#0030FF] tabular-nums">
                    {formatTime(ch.time)} · STEP 0{idx + 1}
                  </div>
                  <div className="mt-1 text-xs font-semibold text-[#251B63] line-clamp-1">
                    {ch.label}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};
