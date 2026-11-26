import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Conhecimentos } from './conhecimentos';

describe('Conhecimentos', () => {
  let component: Conhecimentos;
  let fixture: ComponentFixture<Conhecimentos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Conhecimentos],
    }).compileComponents();

    fixture = TestBed.createComponent(Conhecimentos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
