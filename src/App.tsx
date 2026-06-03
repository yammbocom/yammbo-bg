/*
 * Yammbo BG — Background Remover
 * Based on cut-it-out by Suvink (Apache-2.0). Rebranded by Yammbo.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 */

import { ImageUploader } from './components/ImageUploader';
import { CanvasViewer } from './components/CanvasViewer';
import { useAppStore } from './store/useAppStore';
import { useBackgroundRemoval } from './hooks/useBackgroundRemoval';
import { Scissors } from 'lucide-react';
import { useI18n } from './i18n';

const SOURCE_URL = 'https://github.com/yammbocom/yammbo-bg';

function LangToggle() {
  const { lang, setLang } = useI18n();
  return (
    <div className="flex items-center rounded-lg border border-zinc-800 overflow-hidden text-xs font-semibold">
      {(['en', 'es'] as const).map((l) => (
        <button
          key={l}
          onClick={() => setLang(l)}
          className={
            'px-2.5 py-1.5 transition-colors ' +
            (lang === l ? 'bg-white text-black' : 'text-zinc-400 hover:text-white hover:bg-zinc-800')
          }
          aria-pressed={lang === l}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

function App() {
  const originalImage = useAppStore((state) => state.originalImage);
  const { t } = useI18n();

  // Initialize background removal hook
  useBackgroundRemoval();

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-white/20">
      <header className="border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 bg-white rounded-lg flex items-center justify-center">
              <Scissors className="w-5 h-5 text-black" />
            </div>
            <span className="font-bold text-xl tracking-tight text-white">Yammbo BG</span>
          </div>
          <LangToggle />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 min-h-[calc(100vh-8rem)]">
        {!originalImage ? (
          <div className="max-w-2xl mx-auto space-y-12 pt-12">
            <div className="text-center space-y-4">
              <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                {t('heroTitle1')} <br />
                <span className="text-zinc-400">{t('heroTitle2')}</span>
              </h1>
              <p className="text-lg text-zinc-400 max-w-lg mx-auto">{t('heroSubtitle')}</p>
            </div>

            <ImageUploader />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8">
              {[
                { title: t('featPrivacyTitle'), desc: t('featPrivacyDesc') },
                { title: t('featAiTitle'), desc: t('featAiDesc') },
                { title: t('featFreeTitle'), desc: t('featFreeDesc') },
              ].map((item, i) => (
                <div
                  key={i}
                  className="text-center p-4 rounded-lg bg-zinc-900 border border-zinc-800 shadow-sm"
                >
                  <h3 className="font-semibold text-zinc-100 mb-1">{item.title}</h3>
                  <p className="text-sm text-zinc-500">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        ) : (
          <CanvasViewer />
        )}
      </main>

      <footer className="py-6 text-center text-zinc-500 text-sm border-t border-zinc-900">
        <p>
          <span className="text-zinc-400">Yammbo BG</span>
          {' · '}
          <a
            href={SOURCE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-white transition-colors underline-offset-2 hover:underline"
          >
            {t('source')}
          </a>
        </p>
      </footer>
    </div>
  );
}

export default App;
