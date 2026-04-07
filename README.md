# Gravity STCC4 CO2 传感器（Mind+ 扩展）
- [English Version](./README_EN.md)<br/>

本扩展用于在 Mind+ 中接入 Gravity STCC4 CO2 传感器，通过 I2C 通讯读取空气中的二氧化碳浓度，并可同时获取温度与湿度数据。

![](arduinoC/_images/featured.png)

## 功能特性
- 基于 STCC4 芯片，支持 CO2 浓度检测
- 支持温度与湿度同步读取
- I2C 通讯，默认地址 `0x64`
- 提供 Mind+ 图形化积木，便于教学与快速开发

## 支持平台
- Arduino
- ESP32
- micro:bit
- ESP32S3bit

## 积木说明
- `初始化 STCC4，地址 [0x64]`
- `STCC4 成功获取数据?`
- `STCC4 [CO2/温度/湿度/状态] 数据`

## 快速开始
1. 在 Mind+ 中加载本扩展：`Gravity STCC4 CO2传感器`。
2. 硬件连接 STCC4 传感器到 I2C 接口（SDA/SCL）。
3. 在程序开始时调用初始化积木，地址保持默认 `0x64`。
4. 循环中先判断“成功获取数据”，再读取 CO2、温度、湿度数据。

## 版本记录
- V0.0.1 首个版本，完成基础数据读取能力