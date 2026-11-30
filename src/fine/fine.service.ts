import { BadRequestException, Injectable } from '@nestjs/common';

const FINE_RATES = {
  general: 5,
  reserve: 20,
  reference: 50,
} as const;

@Injectable()
export class FineService {
  calculate(days: number, type: string) {
    if (!(type in FINE_RATES)) {
      throw new BadRequestException('type ต้องเป็น general, reserve หรือ reference');
    }

    const rate = FINE_RATES[type as keyof typeof FINE_RATES];
    const chargeableDays = Math.max(days - 3, 0);
    const total = Math.min(chargeableDays * rate, 500);

    return { days, type, chargeableDays, rate, total };
  }
}
