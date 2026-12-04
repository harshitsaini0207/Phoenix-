import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';

export type IntroStyle = 'slide' | 'split' | 'orbital';

export interface EventRegistration {
  passId: string;
  eventId: string;
  eventTitle: string;
  day: string;
  time: string;
  venue: string;
  leaderName: string;
  email: string;
  phone: string;
  college: string;
  branchYear: string;
  teamName?: string;
  teammates?: string;
  referralCode?: string;
  registeredAt: string;
}

export interface AmbassadorProfile {
  caCode: string;
  name: string;
  email: string;
  phone: string;
  college: string;
  city: string;
  yearBranch: string;
  socialHandle: string;
  expectedReach: number;
  appliedAt: string;
}

interface FestContextValue {
  registrations: EventRegistration[];
  registerForEvent: (reg: Omit<EventRegistration, 'passId' | 'registeredAt'>) => EventRegistration;
  isRegistered: (eventId: string) => boolean;
  getRegistration: (eventId: string) => EventRegistration | undefined;
  bookmarkedIds: string[];
  toggleBookmark: (itineraryId: string) => void;
  ambassador: AmbassadorProfile | null;
  submitAmbassador: (data: Omit<AmbassadorProfile, 'caCode' | 'appliedAt'>) => AmbassadorProfile;
  introOpen: boolean;
  introStyle: IntroStyle;
  setIntroStyle: (style: IntroStyle) => void;
  closeIntro: () => void;
  replayIntro: (style?: IntroStyle) => void;
}

const FestContext = createContext<FestContextValue | undefined>(undefined);

const STORAGE_KEYS = {
  registrations: 'phoenix_registrations_v1',
  bookmarks: 'phoenix_bookmarks_v1',
  ambassador: 'phoenix_ambassador_v1',
  introStyle: 'phoenix_intro_style_v1',
};

export function FestProvider({ children }: { children: React.ReactNode }) {
  const [registrations, setRegistrations] = useState<EventRegistration[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.registrations);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.bookmarks);
      return raw ? JSON.parse(raw) : ['it-d1-3', 'it-d2-5'];
    } catch {
      return ['it-d1-3', 'it-d2-5'];
    }
  });

  const [ambassador, setAmbassador] = useState<AmbassadorProfile | null>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.ambassador);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });

  const [introStyle, setIntroStyleState] = useState<IntroStyle>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.introStyle) as IntroStyle | null;
      return saved && ['slide', 'split', 'orbital'].includes(saved) ? saved : 'slide';
    } catch {
      return 'slide';
    }
  });

  // Always play the intro animation when the user opens the website fresh
  const [introOpen, setIntroOpen] = useState<boolean>(true);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.registrations, JSON.stringify(registrations));
    } catch {
      // ignore storage quota errors
    }
  }, [registrations]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookmarks, JSON.stringify(bookmarkedIds));
    } catch {
      // ignore
    }
  }, [bookmarkedIds]);

  useEffect(() => {
    try {
      if (ambassador) {
        localStorage.setItem(STORAGE_KEYS.ambassador, JSON.stringify(ambassador));
      }
    } catch {
      // ignore
    }
  }, [ambassador]);

  const setIntroStyle = (style: IntroStyle) => {
    setIntroStyleState(style);
    try {
      localStorage.setItem(STORAGE_KEYS.introStyle, style);
    } catch {
      // ignore
    }
  };

  const registerForEvent = (
    reg: Omit<EventRegistration, 'passId' | 'registeredAt'>
  ): EventRegistration => {
    const existing = registrations.find((r) => r.eventId === reg.eventId);
    if (existing) return existing;

    const randomCode = Math.floor(1000 + Math.random() * 9000);
    const created: EventRegistration = {
      ...reg,
      passId: `PIR-26-${randomCode}`,
      registeredAt: new Date().toISOString(),
    };
    setRegistrations((prev) => [created, ...prev]);
    return created;
  };

  const isRegistered = useCallback(
    (eventId: string) => registrations.some((r) => r.eventId === eventId),
    [registrations]
  );

  const getRegistration = useCallback(
    (eventId: string) => registrations.find((r) => r.eventId === eventId),
    [registrations]
  );

  const toggleBookmark = (itineraryId: string) => {
    setBookmarkedIds((prev) =>
      prev.includes(itineraryId)
        ? prev.filter((id) => id !== itineraryId)
        : [...prev, itineraryId]
    );
  };

  const submitAmbassador = (
    data: Omit<AmbassadorProfile, 'caCode' | 'appliedAt'>
  ): AmbassadorProfile => {
    const cleanFirst =
      data.name
        .trim()
        .split(/\s+/)[0]
        ?.replace(/[^a-zA-Z0-9]/g, '')
        .toUpperCase()
        .slice(0, 6) || 'EMBER';
    const suffix = Math.floor(10 + Math.random() * 89);
    const profile: AmbassadorProfile = {
      ...data,
      caCode: `PIR-${cleanFirst}${suffix}`,
      appliedAt: new Date().toISOString(),
    };
    setAmbassador(profile);
    return profile;
  };

  const closeIntro = useCallback(() => setIntroOpen(false), []);

  const replayIntro = useCallback((style?: IntroStyle) => {
    if (style) setIntroStyle(style);
    setIntroOpen(true);
  }, []);

  return (
    <FestContext.Provider
      value={{
        registrations,
        registerForEvent,
        isRegistered,
        getRegistration,
        bookmarkedIds,
        toggleBookmark,
        ambassador,
        submitAmbassador,
        introOpen,
        introStyle,
        setIntroStyle,
        closeIntro,
        replayIntro,
      }}
    >
      {children}
    </FestContext.Provider>
  );
}

export function useFest() {
  const ctx = useContext(FestContext);
  if (!ctx) throw new Error('useFest must be used within a FestProvider');
  return ctx;
}
