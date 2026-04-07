
    //% color="#228B22" iconWidth=50 iconHeight=40
    namespace SEN0678{
    //% block="Init STCC4 in [address]" blockType="command"
    //% address.shadow="dropdown" address.options="address" 
    export function myBlock0(parameter: any, block: any) {
        let address= parameter.address.code
        Generator.addInclude("myBlock4248",`#include "DFRobot_STCC4.h"`)
        Generator.addObject("myBlock2068",`DFRobot_STCC4_I2C sensor(&Wire, ${address}) `,"")
        Generator.addSetup("myBlock8780",`while(!sensor.begin()){delay(500);} `)
        Generator.addSetup("myBlock4219",`sensor.wakeup();`)
        Generator.addSetup("myBlock4220",`delay(10);`)
        Generator.addSetup("myBlock4221",`sensor.startMeasurement();`)
        
    }

    //% block="STCC4 managed to get data?" blockType="boolean"
    export function myBlock1(parameter: any, block: any) {
        Generator.addObject("myBlock4278",`float temperature`,"")
        Generator.addObject("myBlock4288",`float humidity`,"")
        Generator.addObject("myBlock4298",`uint16_t co2Concentration`,"")
        Generator.addObject("myBlock4208",`uint16_t sensorStatus`,"")
        Generator.addCode(`sensor.measurement(&co2Concentration,&temperature,&humidity,&sensorStatus)`)
    }
        

    //% block="STCC4 [data] data" blockType="reporter"
    //% data.shadow="dropdown" data.options="data" 
    export function myBlock2(parameter: any, block: any) {
        let data= parameter.data.code
        Generator.addCode(`${data}`)
    }
}
    