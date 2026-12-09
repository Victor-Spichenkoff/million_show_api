import {ApiProperty, PartialType} from '@nestjs/swagger';
import { SignInDto } from './signin.dto';
import {IsEnum, IsOptional} from "class-validator";
import {UserRoles} from "../../../../types/roles";

export class SignupDto extends PartialType(SignInDto) {
    @ApiProperty()
    @IsOptional()
    @IsEnum(["normal", "adm"], { message: 'There\'s only "normal" and "adm"' })
    role?: UserRoles
}
