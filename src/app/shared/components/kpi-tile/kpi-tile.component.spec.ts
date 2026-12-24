import { ComponentFixture, TestBed } from '@angular/core/testing';
import { KpiTileComponent } from './kpi-tile.component';

describe('KpiTileComponent', () => {
  let fixture: ComponentFixture<KpiTileComponent>;

  beforeEach(async () => {
    spyOn(window, 'matchMedia').and.returnValue({
      matches: true,
      media: '',
      onchange: null,
      addListener: () => undefined,
      removeListener: () => undefined,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      dispatchEvent: () => false,
    });

    await TestBed.configureTestingModule({
      imports: [KpiTileComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(KpiTileComponent);
    fixture.componentRef.setInput('label', 'Total cases');
    fixture.componentRef.setInput('value', 4964587);
    fixture.detectChanges();
  });

  it('renders a formatted KPI value', () => {
    const text = fixture.nativeElement.textContent as string;
    expect(text).toContain('Total cases');
    expect(text).toContain('4,964,587');
  });
});
