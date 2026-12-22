export type TutorMotion = "float" | "orbit" | "pulse" | "calm";
export type TutorScene = "sunrise" | "aurora" | "focus";
export type TutorCharacter = "nova" | "atlas" | "mira" | "echo";

export type TutorPreferences = {
  character: TutorCharacter;
  motion: TutorMotion;
  scene: TutorScene;
  voiceURI: string;
  rate: number;
  pitch: number;
};

export const tutorPreferencesKey = "careerTutorPreferences";

export const defaultTutorPreferences: TutorPreferences = {
  character: "nova",
  motion: "float",
  scene: "sunrise",
  voiceURI: "",
  rate: 0.95,
  pitch: 1,
};

export function loadTutorPreferences(): TutorPreferences {
  if (typeof window === "undefined") return defaultTutorPreferences;
  try {
    const saved = JSON.parse(window.localStorage.getItem(tutorPreferencesKey) ?? "{}") as Partial<TutorPreferences>;
    return {
      character: ["nova", "atlas", "mira", "echo"].includes(saved.character ?? "") ? saved.character as TutorCharacter : defaultTutorPreferences.character,
      motion: ["float", "orbit", "pulse", "calm"].includes(saved.motion ?? "") ? saved.motion as TutorMotion : defaultTutorPreferences.motion,
      scene: ["sunrise", "aurora", "focus"].includes(saved.scene ?? "") ? saved.scene as TutorScene : defaultTutorPreferences.scene,
      voiceURI: typeof saved.voiceURI === "string" ? saved.voiceURI : "",
      rate: typeof saved.rate === "number" ? Math.min(1.35, Math.max(0.7, saved.rate)) : defaultTutorPreferences.rate,
      pitch: typeof saved.pitch === "number" ? Math.min(1.4, Math.max(0.7, saved.pitch)) : defaultTutorPreferences.pitch,
    };
  } catch {
    return defaultTutorPreferences;
  }
}

export function saveTutorPreferences(preferences: TutorPreferences) {
  window.localStorage.setItem(tutorPreferencesKey, JSON.stringify(preferences));
  window.dispatchEvent(new CustomEvent("career-tutor-preferences", { detail: preferences }));
}
