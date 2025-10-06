import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UploadAiComponent } from './upload-ai.component';

describe('UploadAiComponent', () => {
  let component: UploadAiComponent;
  let fixture: ComponentFixture<UploadAiComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UploadAiComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UploadAiComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
