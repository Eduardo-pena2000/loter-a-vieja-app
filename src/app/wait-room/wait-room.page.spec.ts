import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { WaitRoomPage } from './wait-room.page';

describe('WaitRoomPage', () => {
  let component: WaitRoomPage;
  let fixture: ComponentFixture<WaitRoomPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ WaitRoomPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(WaitRoomPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
