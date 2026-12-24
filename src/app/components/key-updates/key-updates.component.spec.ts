import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KeyUpdatesComponent } from './key-updates.component';

describe('KeyUpdatesComponent', () => {
  let fixture: ComponentFixture<KeyUpdatesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KeyUpdatesComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(KeyUpdatesComponent);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });
});
