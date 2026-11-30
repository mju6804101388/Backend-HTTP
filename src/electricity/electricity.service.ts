import { BadRequestException, Injectable } from '@nestjs/common';

const SERVICE_CHARGES = {
  residential: 40,
  business: 90,
} as const;

@Injectable()
export class ElectricityService {
  calculate(units: number, type: string) {
    if (!(type in SERVICE_CHARGES)) {
      throw new BadRequestException('type ต้องเป็น residential หรือ business');
    }

    const energyCharge = Math.min(units, 150) * 3 + Math.max(units - 150, 0) * 4;
    const serviceCharge = SERVICE_CHARGES[type as keyof typeof SERVICE_CHARGES];

    return {
      units,
      type,
      energyCharge,
      serviceCharge,
      total: energyCharge + serviceCharge,
    };
  }
}
