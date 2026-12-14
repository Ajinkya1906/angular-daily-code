import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TemplateDrivenForm2 } from './template-driven-form2';

describe('TemplateDrivenForm2', () => {
  let component: TemplateDrivenForm2;
  let fixture: ComponentFixture<TemplateDrivenForm2>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TemplateDrivenForm2]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TemplateDrivenForm2);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
