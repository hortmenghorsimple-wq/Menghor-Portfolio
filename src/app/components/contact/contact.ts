import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { PROFILE } from '../../data/profile';
import { RevealDirective } from '../../directives/reveal.directive';
import { prefersReducedMotion } from '../../utils/scroll';
import { IconComponent } from '../icon/icon';
import { SectionHeadingComponent } from '../section-heading/section-heading';

type SubmitStatus = 'idle' | 'preparing' | 'ready';
type CopyStatus = 'idle' | 'copied' | 'failed';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule, IconComponent, RevealDirective, SectionHeadingComponent],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContactComponent implements OnDestroy {
  private readonly formBuilder = inject(FormBuilder);
  private readonly successPanel = viewChild<ElementRef<HTMLElement>>('successPanel');

  readonly profile = PROFILE;
  readonly submitted = signal(false);
  readonly status = signal<SubmitStatus>('idle');
  readonly copyState = signal<CopyStatus>('idle');
  readonly mailtoUrl = signal('');

  readonly copyLabel = computed(() => {
    switch (this.copyState()) {
      case 'copied':
        return 'Copied!';
      case 'failed':
        return 'Copy unavailable';
      default:
        return 'Copy message';
    }
  });

  readonly form = this.formBuilder.nonNullable.group({
    fullName: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(60)]],
    email: ['', [Validators.required, Validators.email, Validators.maxLength(120)]],
    subject: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
    message: ['', [Validators.required, Validators.minLength(10), Validators.maxLength(1000)]],
  });

  private submitTimer = 0;
  private focusTimer = 0;
  private copyTimer = 0;

  get fullNameControl() {
    return this.form.controls.fullName;
  }

  get emailControl() {
    return this.form.controls.email;
  }

  get subjectControl() {
    return this.form.controls.subject;
  }

  get messageControl() {
    return this.form.controls.message;
  }

  get showNameError(): boolean {
    const control = this.fullNameControl;
    return control.invalid && (control.touched || this.submitted());
  }

  get showEmailError(): boolean {
    const control = this.emailControl;
    return control.invalid && (control.touched || this.submitted());
  }

  get showSubjectError(): boolean {
    const control = this.subjectControl;
    return control.invalid && (control.touched || this.submitted());
  }

  get showMessageError(): boolean {
    const control = this.messageControl;
    return control.invalid && (control.touched || this.submitted());
  }

  get nameError(): string {
    const control = this.fullNameControl;
    if (control.hasError('required')) {
      return 'Please enter your full name.';
    }
    if (control.hasError('minlength')) {
      return 'Your name should be at least 2 characters.';
    }
    if (control.hasError('maxlength')) {
      return 'Please keep your name under 60 characters.';
    }
    return '';
  }

  get emailError(): string {
    const control = this.emailControl;
    if (control.hasError('required')) {
      return 'Please enter your email address.';
    }
    if (control.hasError('email')) {
      return 'That email address does not look quite right.';
    }
    if (control.hasError('maxlength')) {
      return 'Please use an email address under 120 characters.';
    }
    return '';
  }

  get subjectError(): string {
    const control = this.subjectControl;
    if (control.hasError('required')) {
      return 'Please add a subject.';
    }
    if (control.hasError('minlength')) {
      return 'Please use at least 3 characters for the subject.';
    }
    if (control.hasError('maxlength')) {
      return 'Please keep the subject under 100 characters.';
    }
    return '';
  }

  get messageError(): string {
    const control = this.messageControl;
    if (control.hasError('required')) {
      return 'Please tell me a little about your idea or question.';
    }
    if (control.hasError('minlength')) {
      return 'Please add a little more detail — at least 10 characters.';
    }
    if (control.hasError('maxlength')) {
      return 'Please keep your message under 1,000 characters.';
    }
    return '';
  }

  ngOnDestroy(): void {
    window.clearTimeout(this.submitTimer);
    window.clearTimeout(this.focusTimer);
    window.clearTimeout(this.copyTimer);
  }

  onSubmit(): void {
    this.submitted.set(true);
    this.copyState.set('idle');
    window.clearTimeout(this.copyTimer);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.focusFirstInvalidField();
      return;
    }

    const values = this.form.getRawValue();
    const mailto = this.buildMailtoUrl(values);
    this.mailtoUrl.set(mailto);
    this.status.set('preparing');

    // Trigger the email handoff inside the submit gesture so browsers allow it.
    const mailLink = document.createElement('a');
    mailLink.href = mailto;
    mailLink.rel = 'noopener';
    mailLink.style.display = 'none';
    document.body.appendChild(mailLink);
    mailLink.click();
    mailLink.remove();

    window.clearTimeout(this.submitTimer);
    this.submitTimer = window.setTimeout(() => {
      this.status.set('ready');
      window.clearTimeout(this.focusTimer);
      this.focusTimer = window.setTimeout(() => {
        this.successPanel()?.nativeElement.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'nearest',
        });
      }, 80);
    }, 650);
  }

  async copyMessage(): Promise<void> {
    const values = this.form.getRawValue();
    const text = [
      `Subject: ${values.subject}`,
      '',
      values.message,
      '',
      '—',
      values.fullName,
      values.email,
    ].join('\r\n');

    if (!navigator.clipboard?.writeText) {
      this.copyState.set('failed');
      this.scheduleCopyReset();
      return;
    }

    try {
      await navigator.clipboard.writeText(text);
      this.copyState.set('copied');
    } catch {
      this.copyState.set('failed');
    }
    this.scheduleCopyReset();
  }

  resetForm(): void {
    window.clearTimeout(this.submitTimer);
    window.clearTimeout(this.copyTimer);
    this.form.reset();
    this.submitted.set(false);
    this.status.set('idle');
    this.copyState.set('idle');
    this.mailtoUrl.set('');
    this.focusTimer = window.setTimeout(() => {
      document.getElementById('contact-full-name')?.focus();
    }, 60);
  }

  private buildMailtoUrl(values: {
    fullName: string;
    email: string;
    subject: string;
    message: string;
  }): string {
    const body = [
      `Hi ${this.profile.firstName},`,
      '',
      values.message,
      '',
      'Best regards,',
      values.fullName,
      values.email,
    ].join('\r\n');

    return `mailto:${this.profile.email}?subject=${encodeURIComponent(values.subject)}&body=${encodeURIComponent(body)}`;
  }

  private focusFirstInvalidField(): void {
    window.clearTimeout(this.focusTimer);
    this.focusTimer = window.setTimeout(() => {
      const firstInvalid = document.querySelector<HTMLElement>(
        '.contact-form .field.is-invalid input, .contact-form .field.is-invalid textarea',
      );
      firstInvalid?.focus();
    }, 40);
  }

  private scheduleCopyReset(): void {
    window.clearTimeout(this.copyTimer);
    this.copyTimer = window.setTimeout(() => this.copyState.set('idle'), 2400);
  }
}
