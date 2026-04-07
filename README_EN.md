# Gravity STCC4 CO2 Sensor (Mind+ Extension)
- [中文版](./README.md)<br/>

This extension integrates the Gravity STCC4 CO2 sensor into Mind+. It communicates over I2C to read CO2 concentration in the air, and can also provide temperature and humidity values.

![](arduinoC/_images/featured.png)

## Features
- Based on the STCC4 chip for CO2 concentration sensing
- Reads CO2, temperature, and humidity data
- I2C communication with default address `0x64`
- Graphical Mind+ blocks for fast prototyping and STEAM education

## Supported Platforms
- Arduino
- ESP32
- micro:bit
- ESP32S3bit

## Blocks
- `Init STCC4 in [address]`
- `STCC4 managed to get data?`
- `STCC4 [data] data`

## Quick Start
1. Add the extension: `Gravity STCC4 CO2 Sensor` in Mind+.
2. Connect the STCC4 sensor to the I2C interface (SDA/SCL).
3. Initialize the sensor at startup with the default address `0x64`.
4. In the loop, check whether data is available, then read CO2, temperature, and humidity.

## Version
- V0.0.1 Initial release with basic data reading support