import {Model, DataTypes} from "sequelize"
import sequelize from "../config/db.js";

import type {
    InferAttributes,
    InferCreationAttributes,
    CreationOptional
} from "sequelize";


class Student extends Model<
    InferAttributes<Student>,
    InferCreationAttributes<Student>
>{
    declare id : CreationOptional<number>;
    declare firstName : string;
    declare lastName : string;
    declare email : string;
    declare createdAt: CreationOptional<Date>;
    declare updatedAt: CreationOptional<Date>;

}
Student.init(
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true
        },
        firstName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        lastName: {
            type: DataTypes.STRING,
            allowNull: false
        },
        email: {
            type: DataTypes.STRING,
            allowNull: false,
            unique: true
        },
        createdAt: DataTypes.DATE,
        updatedAt: DataTypes.DATE
    },
    {
        sequelize,
        tableName: "students",
        timestamps: true
    }
);

export default Student;