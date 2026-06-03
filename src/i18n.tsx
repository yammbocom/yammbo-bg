/*
 * Yammbo BG — lightweight EN/ES i18n (no external deps).
 */
import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

export type Lang = 'en' | 'es';

const dict = {
  en: {
    heroTitle1: 'Remove image backgrounds',
    heroTitle2: '100% automatically',
    heroSubtitle:
      'Free and open-source. Runs entirely in your browser — your images are never uploaded to any server.',
    featPrivacyTitle: 'Private by design',
    featPrivacyDesc: 'Images never leave your device',
    featAiTitle: 'AI powered',
    featAiDesc: 'State-of-the-art segmentation model',
    featFreeTitle: 'Free forever',
    featFreeDesc: 'Open source, no sign-up, no limits',
    uploadActive: 'Drop the image here',
    uploadIdle: 'Click or drag an image to upload',
    uploadHint: 'JPG, PNG or WEBP',
    brushSize: 'Brush size',
    erase: 'Erase',
    restore: 'Restore',
    eraseTip: 'Erase mode (E)',
    restoreTip: 'Restore mode (R)',
    decreaseTip: 'Decrease size ([)',
    increaseTip: 'Increase size (])',
    undoTip: 'Undo (Ctrl+Z)',
    redoTip: 'Redo (Ctrl+Shift+Z)',
    processing: 'Removing background…',
    startOver: 'Start over',
    download: 'Download PNG',
    source: 'Source (Apache-2.0)',
  },
  es: {
    heroTitle1: 'Quita el fondo de tus imágenes',
    heroTitle2: '100% automático',
    heroSubtitle:
      'Gratis y open-source. Corre 100% en tu navegador — tus imágenes nunca se suben a ningún servidor.',
    featPrivacyTitle: 'Privado por diseño',
    featPrivacyDesc: 'Las imágenes nunca salen de tu dispositivo',
    featAiTitle: 'Con IA',
    featAiDesc: 'Modelo de segmentación de última generación',
    featFreeTitle: 'Gratis siempre',
    featFreeDesc: 'Open source, sin registro, sin límites',
    uploadActive: 'Suelta la imagen aquí',
    uploadIdle: 'Haz clic o arrastra una imagen',
    uploadHint: 'JPG, PNG o WEBP',
    brushSize: 'Pincel',
    erase: 'Borrar',
    restore: 'Restaurar',
    eraseTip: 'Modo borrar (E)',
    restoreTip: 'Modo restaurar (R)',
    decreaseTip: 'Reducir ([)',
    increaseTip: 'Aumentar (])',
    undoTip: 'Deshacer (Ctrl+Z)',
    redoTip: 'Rehacer (Ctrl+Shift+Z)',
    processing: 'Quitando el fondo…',
    startOver: 'Empezar de nuevo',
    download: 'Descargar PNG',
    source: 'Código (Apache-2.0)',
  },
} as const;

export type Key = keyof typeof dict['en'];

const I18nContext = createContext<{
  lang: Lang;
  setLang: (l: Lang) => void;
  t: (k: Key) => string;
}>({ lang: 'en', setLang: () => {}, t: (k) => k });

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(() => {
    const saved = (typeof localStorage !== 'undefined' && localStorage.getItem('yammbo-bg-lang')) as Lang | null;
    if (saved === 'en' || saved === 'es') return saved;
    return 'en';
  });

  const setLang = (l: Lang) => {
    try {
      localStorage.setItem('yammbo-bg-lang', l);
    } catch {
      /* ignore */
    }
    setLangState(l);
  };

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (k: Key) => dict[lang][k] ?? dict.en[k] ?? k;

  return <I18nContext.Provider value={{ lang, setLang, t }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
