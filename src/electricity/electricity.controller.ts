import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { ElectricityService } from './electricity.service.js';

@Controller('electricity')
export class ElectricityController {
  constructor(private readonly electricityService: ElectricityService) {}

  @Get()
  calculate(@Query('units') units?: string, @Query('type') type?: string) {
    const parsedUnits = Number(units);
    if (units === undefined || units.trim() === '' || !Number.isInteger(parsedUnits) || parsedUnits < 0) {
      throw new BadRequestException('units ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    if (!type) {
      throw new BadRequestException('กรุณาระบุ type');
    }

    return this.electricityService.calculate(parsedUnits, type);
  }
}
// รับ units และ type    ตรวจว่าหน่วยไฟเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป แล้วส่งให้ ElectricityService คำนวณค่าไฟ  