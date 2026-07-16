/** Замените на реальный e-mail перед публикацией */
export const CONTACT_EMAIL = "snc.sysconsult@gmail.com";
export const CONTACT_SUBJECT = "Заявка на консультацию";

export const MAILTO_HREF = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(CONTACT_SUBJECT)}`;

/** Дополнительный канал связи. null — не показываем */
export const CONTACT_SECONDARY: { href: string; label: string } | null = null;
// Пример: { href: "https://t.me/username", label: "Telegram" }
