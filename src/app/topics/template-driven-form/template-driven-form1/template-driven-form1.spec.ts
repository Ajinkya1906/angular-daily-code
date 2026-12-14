import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateDrivenForm1 } from './template-driven-form1';

describe('TemplateDrivenForm1', () => {
  let component: TemplateDrivenForm1;
  let fixture: ComponentFixture<TemplateDrivenForm1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateDrivenForm1]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplateDrivenForm1);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
