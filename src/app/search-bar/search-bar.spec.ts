// src/app/search-bar/search-bar.spec.ts
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SearchBarComponent } from './search-bar'; // ✅ Correto: SearchBarComponent

describe('SearchBarComponent', () => { // ✅ Nome correto
  let component: SearchBarComponent; // ✅ Tipo correto
  let fixture: ComponentFixture<SearchBarComponent>; // ✅ Tipo correto

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [SearchBarComponent] // ✅ Nome correto
    })
    .compileComponents();

    fixture = TestBed.createComponent(SearchBarComponent); // ✅ Nome correto
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
