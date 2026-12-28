import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { AppComponent } from './app.component';
import Routes from './app.routes';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter(Routes)],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it(`should have the 'todo-list' title`, () => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.componentInstance;
    expect(app.title).toEqual('todo-list');
  });

  it('should render the application shell', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
  });

  async function openTodoList() {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.autoDetectChanges();
    await TestBed.inject(Router).navigateByUrl('/todo-list');
    await fixture.whenStable();
    return { fixture, page: fixture.nativeElement as HTMLElement };
  }

  it('should populate the form when Edit is clicked', async () => {
    const { fixture, page } = await openTodoList();
    const task = page.querySelector('app-task')!;
    const title = task.querySelector('label')!.textContent.trim();
    const edit = Array.from(task.querySelectorAll('button')).find(
      button => button.textContent.trim() === 'Edit'
    );

    edit!.click();
    await fixture.whenStable();

    expect(page.querySelector<HTMLInputElement>('#taskTitleInput')!.value).toBe(title);
    expect(page.querySelector('form button')!.textContent).toContain('Edit Task');
  });

  it('should show a toast when a task is completed', async () => {
    const { page } = await openTodoList();
    page.querySelector<HTMLInputElement>('app-task input[type="checkbox"]')!.click();

    await expect.poll(() => page.querySelector('ngb-toast')?.textContent).toContain('Task Done!');
  });
});
