import { TestBed } from '@angular/core/testing';
import { RouterModule } from '@angular/router';
import { KeycloakService } from 'keycloak-angular';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RouterModule.forRoot([])],
      declarations: [App],
      providers: [
        {
          provide: KeycloakService,
          useValue: {
            isLoggedIn: () => false,
            getUserRoles: () => [],
            login: () => Promise.resolve(),
            logout: () => Promise.resolve()
          }
        }
      ]
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render navigation', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('.navbar-brand')?.textContent).toContain('Navbar');
  });
});
