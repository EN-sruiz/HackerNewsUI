import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListNews } from './list-news';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { By } from '@angular/platform-browser';

describe('ListNews', () => {
  let component: ListNews;
  let fixture: ComponentFixture<ListNews>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListNews],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]

    })
    .compileComponents();

    fixture = TestBed.createComponent(ListNews);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

     it('should render filter Block', () => {
      const titleElement = fixture.debugElement.query(By.css('.search-input')).nativeElement;
      expect(titleElement.textContent).toContain('');
    });
});
