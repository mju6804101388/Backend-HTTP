import { BadRequestException, Controller, Get, Query } from '@nestjs/common';
import { FineService } from './fine.service.js';

@Controller('fine')
export class FineController {
  constructor(private readonly fineService: FineService) {}

  @Get()
  calculate(@Query('days') days?: string, @Query('type') type?: string) {
    const parsedDays = Number(days);
    if (days === undefined || days.trim() === '' || !Number.isInteger(parsedDays) || parsedDays < 0) {
      throw new BadRequestException('days ต้องเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป');
    }
    if (!type) {
      throw new BadRequestException('กรุณาระบุ type');
    }

    return this.fineService.calculate(parsedDays, type);
  }
}
// รับ days และ type  ตรวจว่าวันเป็นจำนวนเต็มตั้งแต่ 0 ขึ้นไป แล้วส่งให้ FineService คำนวณค่าปรับ  