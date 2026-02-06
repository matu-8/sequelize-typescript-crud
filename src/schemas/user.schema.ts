import {
  AllowNull,
  Column,
  DataType,
  Default,
  HasMany,
  IsEmail,
  IsUUID,
  Length,
  Model,
  PrimaryKey,
  Table,
  Unique,
} from "sequelize-typescript";
import { Book } from "./book.schema.js";

@Table
export class User extends Model {
  @PrimaryKey
  @IsUUID(4)
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string;

  @AllowNull(false)
  @Length({ min: 3 })
  @Unique
  @Column(DataType.STRING)
  declare username: string;

  @AllowNull(false)
  @IsEmail
  @Column(DataType.STRING)
  declare email: string;

  @AllowNull(false)
  @Length({ min: 8, max: 10 })
  @Column(DataType.STRING)
  declare password: string;
  
  @HasMany((()=>Book))
  declare books: Book[];
}