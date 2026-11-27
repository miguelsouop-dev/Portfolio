import { LanguageType, RoleType } from '../core/models/portfolio.model';

/** Libellés et textes de la section Contact, entièrement bilingues. */
export interface ContactSectionText {
  badge: string;
  infoTitle: string;
  emailLabel: string;
  phoneLabel: string;
  locationLabel: string;
  location: string;
  socialTitle: string;
  socialGithubLabel: string;
  socialLinkedinLabel: string;
  socialEmailLabel: string;
  formTitle: string;
  nameLabel: string;
  companyLabel: string;
  subjectLabel: string;
  messageLabel: string;
  submitLabel: string;
  successMessage: string;
  sendingLabel: string;
  errorMessage: string;
  invalidMessage: string;
  waitMessage: string;
}

export const CONTACT_INFO = {
  email: 'miguelsouop@gmail.com',
  phone: '+237 676 00 77 85 / +237 697 91 27 43',
  github: 'https://github.com/miguelsouop-dev',
  linkedin: 'https://www.linkedin.com/in/miguel-souop-7554a139b/',
} as const;

export const CONTACT_SECTION_TEXT: Record<LanguageType, ContactSectionText> = {
  fr: {
    badge: 'CONTACT',
    infoTitle: 'Informations de contact',
    emailLabel: 'Email',
    phoneLabel: 'Téléphone',
    locationLabel: 'Localisation',
    location: 'Douala - Cameroun',
    socialTitle: 'Réseaux Sociaux',
    socialGithubLabel: 'Profil GitHub de Miguel Souop',
    socialLinkedinLabel: 'Profil LinkedIn de Miguel Souop',
    socialEmailLabel: 'Envoyer un email à Miguel Souop',
    formTitle: 'Envoyez-moi un message',
    nameLabel: 'Nom',
    companyLabel: 'Entreprise',
    subjectLabel: 'Sujet',
    messageLabel: 'Message',
    submitLabel: 'Envoyer le message',
    successMessage: 'Votre message a été envoyé avec succès ! Vous allez recevoir une confirmation par email.',
    sendingLabel: 'Envoi en cours…',
    errorMessage: "Une erreur est survenue lors de l'envoi. Réessayez ou écrivez-moi directement par email.",
    invalidMessage: 'Merci de renseigner votre nom, un email valide et votre message.',
    waitMessage: 'Votre message vient d\'être envoyé. Merci de patienter quelques secondes avant un nouvel envoi.',
  },
  en: {
    badge: 'CONTACT',
    infoTitle: 'Contact information',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    locationLabel: 'Location',
    location: 'Douala - Cameroon',
    socialTitle: 'Social Media',
    socialGithubLabel: 'Miguel Souop GitHub profile',
    socialLinkedinLabel: 'Miguel Souop LinkedIn profile',
    socialEmailLabel: 'Email Miguel Souop',
    formTitle: 'Send me a message',
    nameLabel: 'Name',
    companyLabel: 'Company',
    subjectLabel: 'Subject',
    messageLabel: 'Message',
    submitLabel: 'Send message',
    successMessage: 'Your message was sent successfully! You will receive a confirmation email.',
    sendingLabel: 'Sending…',
    errorMessage: 'Something went wrong while sending. Please try again or email me directly.',
    invalidMessage: 'Please enter your name, a valid email and your message.',
    waitMessage: 'Your message was just sent. Please wait a few seconds before sending another one.',
  },
};

/** Accroche sous le titre, selon la casquette active puis la langue. */
export const CONTACT_SUBTITLE: Record<LanguageType, Record<RoleType, string>> = {
  fr: {
    'Développeur Fullstack':
      "Un projet en tête ? Une application à développer ? N'hésitez pas à me contacter.",
    'Ethical Hacker':
      "Un projet en tête ? Une application à auditer ? N'hésitez pas à me contacter.",
    'UI/UX Designer':
      "Un projet en tête ? Une interface à concevoir ? N'hésitez pas à me contacter.",
  },
  en: {
    'Développeur Fullstack': 'Got a project in mind? An application to build? Feel free to contact me.',
    'Ethical Hacker': 'Got a project in mind? An application to audit? Feel free to contact me.',
    'UI/UX Designer': 'Got a project in mind? An interface to design? Feel free to contact me.',
  },
};

/** Textes de l'email de réponse automatique envoyé au visiteur (injectés dans le template EmailJS). */
export const AUTOREPLY_TEXT: Record<
  LanguageType,
  { title: string; subtitle: string; greeting: string; intro: string; next: string; signature: string; recap: string }
> = {
  fr: {
    title: 'Message bien reçu',
    subtitle: 'Merci de votre confiance',
    greeting: 'Bonjour',
    intro: "J'ai bien reçu votre message et je vous en remercie. Je l'étudie avec attention.",
    next: 'Je vous répondrai personnellement dans les 24 à 48 heures.',
    signature: 'Cordialement',
    recap: 'Récapitulatif de votre message',
  },
  en: {
    title: 'Message received',
    subtitle: 'Thank you for reaching out',
    greeting: 'Hello',
    intro: 'I have received your message and appreciate you getting in touch. I am reviewing it carefully.',
    next: 'I will reply to you personally within 24 to 48 hours.',
    signature: 'Best regards',
    recap: 'Summary of your message',
  },
};
