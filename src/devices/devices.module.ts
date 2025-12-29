import { Module } from '@nestjs/common';
import { SequelizeModule } from '@nestjs/sequelize';
import { DevicesService } from './devices.service';
import { DevicesController } from './devices.controller';
import { Device } from '../models/device.model';
import { Transaction } from '../models/transaction.model';

@Module({
  imports: [SequelizeModule.forFeature([Device, Transaction])], 
  providers: [DevicesService],
  controllers: [DevicesController],
  exports: [DevicesService], 
})
export class DevicesModule {}
