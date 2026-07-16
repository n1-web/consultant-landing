/** Замените на реальные данные перед публикацией */
export const CONSULTANT_NAME = "Наталья Смыкова";
export const CONSULTANT_TITLE = "Системный аналитик и бизнес-консультант";

/** Путь к фото относительно public/, например "/photo.jpg". null — фото не показываем */
export const CONSULTANT_PHOTO: string | null = null;

export const CONFIDENTIALITY_NOTE =
  "[NDA по умолчанию для всех проектов — замените на вашу практику]";

export function getInitials(name: string): string {
  return name
    .replace(/[\[\]]/g, "")
    .split(/\s+/)
    .map((word) => word[0])
    .filter(Boolean)
    .join("")
    .slice(0, 2)
    .toUpperCase();
}
