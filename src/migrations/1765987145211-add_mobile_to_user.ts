import { MigrationInterface, QueryRunner } from "typeorm";

export class AddMobileToUser1765987145211 implements MigrationInterface {
    name = 'AddMobileToUser1765987145211'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "mobile" integer NOT NULL`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "mobile"`);
    }

}
