import { PartialType } from '@nestjs/mapped-types';
import { CreateUserhaseventandhabilityDto } from './create-userhaseventandhability.dto';

export class UpdateUserhaseventandhabilityDto extends PartialType(CreateUserhaseventandhabilityDto) {}
