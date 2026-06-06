import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { EventBoardsPage } from './event-boards.page';

describe('EventBoardsPage', () => {
  let component: EventBoardsPage;
  let fixture: ComponentFixture<EventBoardsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ EventBoardsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(EventBoardsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
