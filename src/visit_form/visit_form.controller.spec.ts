import { Test, TestingModule } from '@nestjs/testing';
import { VisitFormController } from './visit_form.controller';
import { VisitFormService } from './visit_form.service';

describe('VisitFormController', () => {
  let controller: VisitFormController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VisitFormController],
      providers: [VisitFormService],
    }).compile();

    controller = module.get<VisitFormController>(VisitFormController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
