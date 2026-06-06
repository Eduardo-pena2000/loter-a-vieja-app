import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { MyBoardsPage } from './my-boards.page';

describe('MyBoardsPage', () => {
  let component: MyBoardsPage;
  let fixture: ComponentFixture<MyBoardsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ MyBoardsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(MyBoardsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
