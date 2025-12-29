import {
  Table,
  Column,
  Model,
  DataType,
  PrimaryKey,
  Default,
  CreatedAt,
} from 'sequelize-typescript';

@Table({
  tableName: 'transactions',
  timestamps: true,
  createdAt: 'created_at',
  updatedAt: false, // table hanya ada created_at
})
export class Transaction extends Model<Transaction> {

  @PrimaryKey
  @Default(DataType.UUIDV4)
  @Column({
    type: DataType.CHAR(36),
  })
  transaction_id: string;

  @Column({
    type: DataType.CHAR(36),
    allowNull: false,
  })
  device_id: string;

  @Column({
    type: DataType.STRING(255),
    allowNull: false,
  })
  username: string;

  @Column({
    type: DataType.STRING(100),
    allowNull: false,
  })
  event_type: string;

  @Column({
    type: DataType.DATE,
    allowNull: false,
  })
  event_timestamp: Date;

  @Column({
    type: DataType.JSON,
    allowNull: true,
  })
  payload: object;

  @CreatedAt
  created_at: Date;
}
