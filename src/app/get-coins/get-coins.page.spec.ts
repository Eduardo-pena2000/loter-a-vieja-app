import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { GetCoinsPage } from './get-coins.page';

describe('GetCoinsPage', () => {
  let component: GetCoinsPage;
  let fixture: ComponentFixture<GetCoinsPage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ GetCoinsPage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(GetCoinsPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
