import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { SequelizeModule } from '@nestjs/sequelize';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { DevicesModule } from './devices/devices.module';
import { Device } from './models/device.model';
import { TransactionModule } from './transaction/transaction.module';

@Module({
  imports: [

    ConfigModule.forRoot({
      isGlobal: true,
    }),

    SequelizeModule.forRootAsync({
      imports: [ConfigModule],
      inject: [ConfigService],
      useFactory: (configService: ConfigService) => ({
        dialect: 'mysql',
        host: configService.get<string>('DB_HOST'),
        port: configService.get<number>('DB_PORT'),
        username: configService.get<string>('DB_USER'),
        password: configService.get<string>('DB_PASSWORD'),
        database: configService.get<string>('DB_NAME'),
        models: [Device],
        autoLoadModels: true, // auto load model
        synchronize: false,   // table dah wujud
      }),
    }),

    // Module lain
    DevicesModule,

    TransactionModule,
  ],

  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
