import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/sequelize';
import { Device } from '../models/device.model';
import { Transaction } from '../models/transaction.model';
import { v4 as uuidv4 } from 'uuid';

@Injectable()
export class DevicesService {
  // Gunakan NodeJS.Timeout untuk setInterval di Node
  private activeProcesses = new Map<string, NodeJS.Timeout>();
  private usernames = ['Alice', 'Bob', 'Charlie'];

  constructor(
    @InjectModel(Device) private deviceModel: typeof Device,
    @InjectModel(Transaction) private transactionModel: typeof Transaction,
  ) {}

  // Create a new device
  async createDevice(device) {
    return this.deviceModel.create(device);
  }

  // List all devices
  async findAll() {
    return this.deviceModel.findAll();
  }

  // Activate a device and start simulating transactions
  async activateDevice(id: string) {
    const device = await this.deviceModel.findByPk(id);
    if (!device) throw new Error('Device not found');

    // Update status to active
    await device.update({ status: 'active' });

    // Only start interval if not already running
    if (!this.activeProcesses.has(id)) {
      const interval: NodeJS.Timeout = setInterval(async () => {
        const transaction = {
          transaction_id: uuidv4(),
          device_id: device.id,
          username: this.usernames[Math.floor(Math.random() * this.usernames.length)],
          event_type: ['access_granted', 'face_match', 'plate_read'][Math.floor(Math.random() * 3)],
          timestamp: new Date(),
          payload: { info: 'simulated event' },
        };
        await this.transactionModel.create(transaction);
        console.log('Transaction created:', transaction);
      }, Math.floor(Math.random() * 5000) + 1000); // Random 1-6s interval

      this.activeProcesses.set(id, interval);
    }

    return device;
  }

  // Deactivate device and stop simulation
  async deactivateDevice(id: string) {
    const device = await this.deviceModel.findByPk(id);
    if (!device) throw new Error('Device not found');

    await device.update({ status: 'inactive' });

    const interval = this.activeProcesses.get(id);
    if (interval) clearInterval(interval); // Sekarang type betul
    this.activeProcesses.delete(id);

    return device;
  }

  // Fetch all transactions
  async getAllTransactions() {
    return this.transactionModel.findAll({ order: [['timestamp', 'DESC']] });
  }
}
