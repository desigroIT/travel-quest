'use client';

import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';

// ── Types ────────────────────────────────────────────────────────────────────

export type TourType = 'inbound' | 'outbound' | 'visa' | 'flights';

export interface TourTheme {
  /** Primary accent hex  */
  accent: string;
  /** Slightly lighter variant */
  accentLight: string;
  /** Hover/darkened variant */
  accentDark: string;
  /** rgba for radial glows */
  accentGlow: string;
  /** rgba for subtle backgrounds */
  accentSubtle: string;
  /** HSL hue for the canvas fireflies */
  accentHue: number;
  /** Label shown in UI */
  label: string;
}

// ── Theme definitions ────────────────────────────────────────────────────────

export const TOUR_THEMES: Record<TourType, TourTheme> = {
  inbound: {
    accent: '#4A9B7F',
    accentLight: '#5FB896',
    accentDark: '#3A7A63',
    accentGlow: 'rgba(74,155,127,0.18)',
    accentSubtle: 'rgba(74,155,127,0.08)',
    accentHue: 155,
    label: 'INBOUND',
  },
  outbound: {
    accent: '#E07B45',
    accentLight: '#F09060',
    accentDark: '#C0622E',
    accentGlow: 'rgba(224,123,69,0.18)',
    accentSubtle: 'rgba(224,123,69,0.08)',
    accentHue: 22,
    label: 'OUTBOUND',
  },
  visa: {
    accent: '#D4AF37',
    accentLight: '#E5C158',
    accentDark: '#AA841C',
    accentGlow: 'rgba(212,175,55,0.18)',
    accentSubtle: 'rgba(212,175,55,0.08)',
    accentHue: 45,
    label: 'VISA',
  },
  flights: {
    accent: '#5B89FF',
    accentLight: '#7EA3FF',
    accentDark: '#3C64D3',
    accentGlow: 'rgba(91,137,255,0.18)',
    accentSubtle: 'rgba(91,137,255,0.08)',
    accentHue: 220,
    label: 'FLIGHTS',
  },
};

// ── Context ──────────────────────────────────────────────────────────────────

interface TourTypeContextValue {
  tourType: TourType;
  setTourType: (type: TourType) => void;
  theme: TourTheme;
  defaultTourType: TourType;
}

const TourTypeContext = createContext<TourTypeContextValue | null>(null);

import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '@/lib/firebase';

// ── Provider ─────────────────────────────────────────────────────────────────

export function TourTypeProvider({ children }: { children: ReactNode }) {
  const [tourType, setTourType] = useState<TourType>('inbound');
  const [defaultTourType, setDefaultTourType] = useState<TourType>('inbound');
  const [isInitialized, setIsInitialized] = useState(false);

  useEffect(() => {
    const unsub = onSnapshot(doc(db, 'hero_settings', 'global'), (docSnap) => {
      if (docSnap.exists() && docSnap.data().defaultType) {
        const dbDefault = docSnap.data().defaultType as TourType;
        setDefaultTourType(dbDefault);
        setTourType(dbDefault);
      }
      setIsInitialized(true);
    }, (err) => {
      console.error('Failed to subscribe to default hero type', err);
      setIsInitialized(true);
    });
    return () => unsub();
  }, []);

  const theme = TOUR_THEMES[tourType];

  /**
   * Whenever the tour type changes, push all theme tokens into CSS custom
   * properties on <html>. This makes the Tailwind `emerald` colour (which
   * is mapped to `var(--accent)` in tailwind.config.ts) automatically
   * update everywhere without re-rendering individual components.
   */
  useEffect(() => {
    const root = document.documentElement;
    root.style.setProperty('--accent', theme.accent);
    root.style.setProperty('--accent-light', theme.accentLight);
    root.style.setProperty('--accent-dark', theme.accentDark);
    root.style.setProperty('--accent-glow', theme.accentGlow);
    root.style.setProperty('--accent-subtle', theme.accentSubtle);
    root.style.setProperty('--accent-hue', String(theme.accentHue));

    // Animate the body background tint
    root.style.setProperty(
      '--bg-tint',
      tourType === 'inbound'
        ? '#084bb8'
        : tourType === 'outbound'
          ? '#005ae0'
          : tourType === 'visa'
            ? '#0052cc'
            : '#1264e3'
    );
  }, [theme, tourType]);

  return (
    <TourTypeContext.Provider value={{ tourType, setTourType, theme, defaultTourType }}>
      {children}
    </TourTypeContext.Provider>
  );
}

// ── Hook ─────────────────────────────────────────────────────────────────────

export function useTourType(): TourTypeContextValue {
  const ctx = useContext(TourTypeContext);
  if (!ctx) throw new Error('useTourType must be used inside <TourTypeProvider>');
  return ctx;
}
