import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { NewFreeRoomPage } from './new-free-room.page';

describe('NewFreeRoomPage', () => {
  let component: NewFreeRoomPage;
  let fixture: ComponentFixture<NewFreeRoomPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ NewFreeRoomPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(NewFreeRoomPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
