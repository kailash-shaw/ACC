import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { TaskCompletePage } from './task-complete.page';

describe('TaskCompletePage', () => {
  let component: TaskCompletePage;
  let fixture: ComponentFixture<TaskCompletePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ TaskCompletePage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskCompletePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
