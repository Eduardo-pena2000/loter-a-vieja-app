import { async, ComponentFixture, TestBed } from '@angular/core/testing';
import { IonicModule } from '@ionic/angular';

import { PersonalizePage } from './personalize.page';

describe('PersonalizePage', () => {
  let component: PersonalizePage;
  let fixture: ComponentFixture<PersonalizePage>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ PersonalizePage ],
      imports: [IonicModule.forRoot()]
    }).compileComponents();

    fixture = TestBed.createComponent(PersonalizePage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  }));

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
