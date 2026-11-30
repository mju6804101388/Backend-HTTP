import {
  Injectable,
  BadRequestException,
} from '@nestjs/common';

@Injectable()
export class ShippingService {
  calculate(weight: number, zone?: string) {
    const zoneFees = {
      bangkok: 0,
      north: 10,
      south: 25,
    };

    if (!zone || !(zone in zoneFees)) {
      throw new BadRequestException(
        'zone ไม่ถูกต้อง',
      );
    }

    let baseFee = 50;

    if (weight > 1) {
      baseFee += Math.ceil(weight - 1) * 18;
    }

    const zoneFee =
      zoneFees[zone as keyof typeof zoneFees];

    return {
      weight,
      zone,
      baseFee,
      zoneFee,
      total: baseFee + zoneFee,
    };
  }
}