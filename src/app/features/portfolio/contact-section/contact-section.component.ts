import { RevealDirective } from '../../../shared/directives/reveal.directive';
import { Component, computed, inject, signal } from '@angular/core';
import emailjs from '@emailjs/browser';
import { environment } from '../../../../environments/environment';
import { FormsModule, NgForm } from '@angular/forms';
import { ToastService } from '../../../core/services/toast.service';
import { RoleService } from '../../../core/services/role.service';
import { LanguageService } from '../../../core/services/language.service';
import { AUTOREPLY_TEXT, CONTACT_INFO, CONTACT_SECTION_TEXT, CONTACT_SUBTITLE } from '../../../data/contact.data';

@Component({
  selector: 'app-contact-section',
  standalone: true,
  imports: [FormsModule, RevealDirective],
  templateUrl: './contact-section.component.html',
  styleUrl: './contact-section.component.css',
})
export class ContactSectionComponent {
  private readonly roleService = inject(RoleService);
  private readonly langService = inject(LanguageService);
  private readonly toast = inject(ToastService);

  /** Coordonnées statiques (email, téléphone, réseaux). */
  readonly info = CONTACT_INFO;

  /** Libellés bilingues de la section. */
  readonly text = computed(() => CONTACT_SECTION_TEXT[this.langService.currentLang()]);

  /** Accroche dynamique selon la casquette active puis la langue. */
  readonly subtitle = computed(
    () => CONTACT_SUBTITLE[this.langService.currentLang()][this.roleService.activeRole()],
  );

  // Modèle du formulaire de contact
  formData = {
    name: '',
    email: '',
    company: '',
    subject: '',
    message: '',
  };

  private lastSentAt = 0;

  readonly status = signal<'idle' | 'sending' | 'success' | 'error' | 'invalid'>('idle');

  async onSubmit(form?: NgForm): Promise<void> {
    if (this.status() === 'sending') return;

    // Anti-doublon : 20 s minimum entre deux envois
    if (Date.now() - this.lastSentAt < 20_000) {
      this.toast.warning(this.text().waitMessage);
      return;
    }

    if (form && form.invalid) {
      form.control.markAllAsTouched();
      this.status.set('invalid');
      this.toast.warning(this.text().invalidMessage);
      return;
    }

    const { serviceId, templateId, autoReplyTemplateId, publicKey } = environment.emailjs;
    if (!serviceId || !templateId || !publicKey) {
      console.error('EmailJS non configuré : renseigner le fichier .env puis relancer.');
      this.status.set('error');
      this.toast.error(this.text().errorMessage);
      return;
    }

    this.status.set('sending');
    const lang = this.langService.currentLang();
    const { name, email, company, subject, message } = this.formData;
    const t = AUTOREPLY_TEXT[lang];
    const params = {
      from_name: name.trim(),
      from_email: email.trim(),
      company: company.trim() || '—',
      subject:
        subject.trim() ||
        (lang === 'fr' ? 'Nouveau message depuis le portfolio' : 'New message from the portfolio'),
      message: message.trim(),
      sent_at: new Date().toLocaleString(lang === 'fr' ? 'fr-FR' : 'en-GB'),
      // Textes de la réponse automatique (traduits selon la langue du site).
      // Utilisés par l'onglet « Auto-Reply » du template, ou par un 2e template.
      ar_title: t.title,
      ar_subtitle: t.subtitle,
      ar_greeting: `${t.greeting} ${name.trim()},`,
      ar_intro: t.intro,
      ar_next: t.next,
      ar_signature: t.signature,
      ar_recap: t.recap,
    };

    try {
      // 1) Notification vers moi
      await emailjs.send(serviceId, templateId, params, { publicKey });

      // 2) Réponse automatique via un 2e template (optionnel). Inutile si vous
      //    utilisez l'onglet « Auto-Reply » du template principal.
      if (autoReplyTemplateId) {
        try {
          await emailjs.send(serviceId, autoReplyTemplateId, params, { publicKey });
        } catch (err) {
          // Le message principal est parti : un échec de l'accusé ne doit pas bloquer.
          console.warn('Réponse automatique non envoyée :', err);
        }
      }

      this.status.set('success');
      this.lastSentAt = Date.now();
      this.toast.success(this.text().successMessage);
      this.formData = { name: '', email: '', company: '', subject: '', message: '' };
      form?.resetForm(this.formData);
    } catch (err) {
      console.error("Échec de l'envoi EmailJS :", err);
      this.status.set('error');
      this.toast.error(this.text().errorMessage);
    }
  }
}
