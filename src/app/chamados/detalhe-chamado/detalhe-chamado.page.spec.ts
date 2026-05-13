import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalheChamadoPage } from './detalhe-chamado.page';

describe('DetalheChamadoPage', () => {
  let component: DetalheChamadoPage;
  let fixture: ComponentFixture<DetalheChamadoPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalheChamadoPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
