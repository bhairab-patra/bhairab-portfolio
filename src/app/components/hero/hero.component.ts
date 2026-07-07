import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { ScrollRevealDirective } from '../../directives/scroll-reveal.directive';
import { PROFILE, SOCIAL_LINKS, STATS } from '../../data/portfolio-data';

const CODE_SNIPPETS: string[] = [
  '@Component({ selector: "app-root" })',
  'public class EmployeeService {',
  '  @Autowired private EmployeeRepository repo;',
  'const app = bootstrapApplication(AppComponent);',
  'kubectl apply -f deployment.yaml',
  'docker build -t portfolio:latest .',
  'export interface Employee { id: number; }',
  'function reduce(state, action) { return state; }',
  'SELECT * FROM employees WHERE active = true;',
  'public ResponseEntity<Employee> getById(Long id) {',
  '  .pipe(retry(3), catchError(this.handleError));',
  '@RestController @RequestMapping("/api/v1")',
  'helm upgrade --install app ./chart --wait',
  'return Optional.ofNullable(employee)',
  '  .orElseThrow(EmployeeNotFoundException::new);',
  'git commit -m "feat: add resume viewer"',
];

const TYPE_SPEED_MS = 58;
const ROLE_TYPE_SPEED_MS = 75;
const START_DELAY_MS = 250;

@Component({
  selector: 'app-hero',
  standalone: true,
  imports: [ScrollRevealDirective],
  templateUrl: './hero.component.html',
  styleUrl: './hero.component.scss',
})
export class HeroComponent implements OnInit, OnDestroy {
  readonly profile = PROFILE;
  readonly socials = SOCIAL_LINKS;
  readonly stats = STATS;

  readonly codeLines = [...CODE_SNIPPETS, ...CODE_SNIPPETS];
  readonly codeColumns = Array.from({ length: 6 }, (_, i) => i);

  readonly typedPrefix = signal('');
  readonly typedRole = signal('');
  readonly isTypingDone = signal(false);

  private readonly fullPrefix = `Hi, I'm ${this.profile.name} — `;
  private readonly fullRole = this.profile.role;
  private timers: ReturnType<typeof setTimeout>[] = [];

  ngOnInit(): void {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduceMotion) {
      this.typedPrefix.set(this.fullPrefix);
      this.typedRole.set(this.fullRole);
      this.isTypingDone.set(true);
      return;
    }

    this.timers.push(setTimeout(() => this.typePrefix(), START_DELAY_MS));
  }

  ngOnDestroy(): void {
    this.timers.forEach(clearTimeout);
  }

  private typePrefix(index = 0): void {
    this.typedPrefix.set(this.fullPrefix.slice(0, index));
    if (index < this.fullPrefix.length) {
      this.timers.push(setTimeout(() => this.typePrefix(index + 1), TYPE_SPEED_MS));
    } else {
      this.typeRole();
    }
  }

  private typeRole(index = 0): void {
    this.typedRole.set(this.fullRole.slice(0, index));
    if (index < this.fullRole.length) {
      this.timers.push(setTimeout(() => this.typeRole(index + 1), ROLE_TYPE_SPEED_MS));
    } else {
      this.isTypingDone.set(true);
    }
  }
}
