import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  CreatedAt,
  UpdatedAt,
} from 'sequelize-typescript';

@Table({
  tableName: 'device',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: 'updated_at',
})
export class Device extends Model<Device> {

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  name: string;

  @Column({
    field: 'device_type',
    type: DataType.ENUM('access_controller', 'face_reader', 'anpr'),
    allowNull: false,
  })
  deviceType: 'access_controller' | 'face_reader' | 'anpr';

  @Column({
    field: 'ip_address',
    type: DataType.STRING(45),
    allowNull: false,
  })
  ipAddress: string;

  @Column({
    type: DataType.ENUM('active', 'inactive'),
    allowNull: false,
    defaultValue: 'inactive',
  })
  status: 'active' | 'inactive';

  @CreatedAt
  created_at: Date;

  @UpdatedAt
  updated_at: Date;
}
