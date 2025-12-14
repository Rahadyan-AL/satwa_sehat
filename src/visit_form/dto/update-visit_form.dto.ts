import { PartialType } from '@nestjs/mapped-types';
import { CreateVisitFormDto } from './create-visit_form.dto';

export class UpdateVisitFormDto extends PartialType(CreateVisitFormDto) {}
