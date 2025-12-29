import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { DevicesService } from './devices.service';
import { Device } from '../models/device.model';

@Controller('devices')
export class DevicesController {
  constructor(private readonly devicesService: DevicesService) {}

  @Get()
  getAllDevices(): Promise<Device[]> {
    return this.devicesService.findAll();
  }

  @Post()
  create(@Body() body: Partial<Device>) {
    return this.devicesService.createDevice(body);
  }

  @Post(':id/activate')
  activate(@Param('id') id: string) {
    return this.devicesService.activateDevice(id);
  }

  @Post(':id/deactivate')
  deactivate(@Param('id') id: string) {
    return this.devicesService.deactivateDevice(id);
  }

  @Get('transactions')
  getTransactions() {
    return this.devicesService.getAllTransactions();
  }
}
