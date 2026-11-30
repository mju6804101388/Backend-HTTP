import { Module } from '@nestjs/common';
import { createObserveModule } from '@nestjs/observe';
import { AppController } from './app.controller.js';
import { AppService } from './app.service.js';
import { ShippingModule } from './shipping/shipping.module.js';
import { FineModule } from './fine/fine.module.js';
import { ElectricityModule } from './electricity/electricity.module.js';

export const { ObserveModule, ObserveInstrument } = createObserveModule();

@Module({
  imports: [
    ShippingModule,
    FineModule,
    ElectricityModule,
    ObserveModule.forRoot({
      appKey: process.env.OBSERVE_APP_KEY ?? 'YOUR_APP_KEY',
      appSecret: process.env.OBSERVE_APP_SECRET ?? 'YOUR_APP_SECRET',
      serviceId: 'backend-http',
    }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
//Module ใช้จัดกลุ่ม Controller กับ Service ที่เกี่ยวข้องกันไว้ด้วยกัน  
//AppModule เป็นโมดูลหลัก  ทำหน้าที่นำโมดูลย่อยทั้งสามเข้าใน imports  พื่อให้ NestJS โหลด Controller และเปิดใช้งาน route