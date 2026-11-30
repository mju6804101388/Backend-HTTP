import {
  Controller,
  Get,
  Query,
  BadRequestException,
} from '@nestjs/common';
import { ShippingService } from './shipping.service.js';

@Controller('shipping')
export class ShippingController {
  constructor(
    private readonly shippingService: ShippingService,
  ) {}

  @Get()
  calculate(
    @Query('weight') weight?: string,
    @Query('zone') zone?: string,
  ) {
    const numWeight = Number(weight);

    if (
      weight === undefined ||
      weight === '' ||
      Number.isNaN(numWeight) ||
      numWeight <= 0
    ) {
      throw new BadRequestException(
        'weight ต้องมากกว่า 0',
      );
    }

    return this.shippingService.calculate(
      numWeight,
      zone,
    );
  }
}
// รับ weight และ zone จาก URL ตรวจสอบข้อมูล แล้วส่งให้ ShippingService คำนวณ