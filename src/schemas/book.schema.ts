import {
  AllowNull,
  BelongsTo,
  Column,
  DataType,
  Default,
  ForeignKey,
  IsUUID,
  Length,
  Model,
  PrimaryKey,
  Table,
} from "sequelize-typescript";
import { User } from "./user.schema.js";

@Table
export class Book extends Model {
  //primer campo, id
  @PrimaryKey
  @IsUUID(4)
  @Default(DataType.UUIDV4)
  @Column(DataType.UUID)
  declare id: string; //Con esta linea, declaro el campo completo con su tipo de dato.

  //segundo campo: título
  @AllowNull(false)
  @Length({ min: 3, max: 30 })
  @Column(DataType.STRING)
  declare title: string;

  //tercer campo: autor
  @AllowNull(false)
  @Length({ max: 3, min: 30 })
  @Column(DataType.STRING)
  declare author: string;

  //cuarto campo: fecha de lanzamiento
  @AllowNull(false)
  @Column(DataType.DATE)
  declare release_date: Date;

  @ForeignKey((() => User))
  declare userId: number;

  //Relaciones

  @BelongsTo(()=>User)
  declare user: User
}
