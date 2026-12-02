// Type declarations for fuli-avatar (dist/avatar.js and the FuliAvatar browser global).

/** What the avatar is doing; each adds a prop, an expression and its own motion. */
export type ActivityId = 'idle' | 'working' | 'thinking' | 'idea' | 'celebrate' | 'help' | 'resting';

/** How a resting avatar rests: humans sleep or drink coffee, robots and androids charge. */
export type RestStyleId = 'sleep' | 'coffee' | 'charge';

export type RegionId = 'global' | 'east-asia' | 'europe-na' | 'latam-med' | 'south-asia-mena' | 'africa';

export interface Traits {
  /** 0 human (~96.5% normal / ~66% cyber), 1..7 robots & androids */
  form: number;
  palette: number;
  skin: number;
  eyeColor: number;
  hairColor: number;
  hair: number;
  pose: number;
  eyes: number;
  brows: number;
  mouth: number;
  outfit: number;
  outfitColor: number;
  outfitAccent: number;
  /** 0 none, 1..8 and 10..13 accessories. Saved ID 9 resolves to none. */
  accessory: number;
  /** 0 none, 1..3 and 5..6 cyberware. Saved ID 4 resolves to none. */
  cyber: number;
  /** 0 normal everyday companion, 1..6 rare Easter egg styles */
  egg: number;
}

export interface TraitOptions {
  /** Region preset id or ISO-3166 alpha-2 country code (e.g. 'CN', 'US', 'JP', 'ES'). Default 'global'. */
  region?: RegionId | string;
  /** Enable Cyberpunk neon-night palettes, glowing iris rings, cyberware & higher android/robot frequency. */
  cyberpunk?: boolean;
  /** Allow rare seed-triggered Easter egg traits (default true). */
  allowEggs?: boolean;
  /** Current activity (default 'idle'). Sets eyes / mouth / pose unless those traits are overridden. */
  activity?: ActivityId;
  /** For `activity: 'resting'` humans: 'sleep' or 'coffee' (default: picked by seed). Robots always charge. */
  rest?: 'sleep' | 'coffee';
}

export interface AvatarConfig extends TraitOptions {
  /** Pixel width and height, integer 16-4096. Default 256. */
  size?: number;
  /** Enable self-contained pure-SVG breathing, blinking & neon pulse animations (default false). Timing varies per seed. */
  animated?: boolean;
  /** Omit the background fill when true. */
  transparent?: boolean;
  /** Rounded background (default true); false for square. */
  rounded?: boolean;
  /** Override individual traits; invalid values are ignored. */
  traits?: Partial<Traits>;
}

export interface Palette { name: string; bg: string; }
export interface CyberPalette { name: string; bg: string; neon: string; neon2: string; }
export interface SkinColor { name: string; base: string; shade: string; nose: string; mouth: string; blush: string; }
export interface EyeColor { name: string; hex: string; cyber: string; }
export interface HairColor { name: string; base: string; shade: string; hi: string; brow: string; }
export interface OutfitColor { name: string; hex: string; }
export interface RobotChassis { name: string; shell: string; shade: string; dark: string; screen: string; led: string; }
export interface FormStyle { name: string; robot: boolean; }
export interface CyberMod { name: string; }
export interface EggStyle { name: string; rare: boolean; }
export interface ActivityInfo { id: ActivityId; name: string; short: string; }
export interface RestStyleInfo { id: RestStyleId; name: string; }
export interface RegionInfo { id: RegionId; name: string; }
export interface NameDetails { name: string; locale: 'es' | 'zh' | 'en'; given: string; family: string; }
export interface NameConfig { locales?: Array<'es' | 'zh' | 'en'>; region?: RegionId | string; }

export declare const VERSION: '1';
export declare const palettes: readonly Palette[];
export declare const cyberPalettes: readonly CyberPalette[];
export declare const skins: readonly SkinColor[];
export declare const eyeColors: readonly EyeColor[];
export declare const hairColors: readonly HairColor[];
export declare const outfitColors: readonly OutfitColor[];
export declare const robotChassis: readonly RobotChassis[];
export declare const outfitCombos: readonly (readonly [number, number])[];
export declare const forms: readonly FormStyle[];
/** Stable ID lookup. Iterating with forEach skips the retired slot. */
export declare const cyberMods: readonly (CyberMod | undefined)[];
export declare const eggs: readonly EggStyle[];
export declare const activities: readonly ActivityInfo[];
export declare const restStyles: readonly RestStyleInfo[];
export declare const namedEggSeeds: Readonly<Record<string, number>>;
export declare const namedFormSeeds: Readonly<Record<string, number>>;
export declare const regions: readonly RegionInfo[];
/** Exclusive upper ID bound for each trait. */
export declare const options: Readonly<Record<keyof Traits, number>>;
export declare const combinationCount: number;
/** Labels indexed by stable trait ID. forEach skips retired IDs. */
export declare const partNames: Readonly<
  Record<Exclude<keyof Traits, 'accessory' | 'cyber'>, readonly string[]> &
  Record<'accessory' | 'cyber', readonly (string | undefined)[]>
>;
export declare const nameLocales: readonly ['es', 'zh', 'en'];

export declare function regionForCountry(countryCode?: string | null): RegionId;
export declare function createAvatar(seed?: string | number, config?: AvatarConfig | null): string;
export declare function restStyle(seed?: string | number, config?: AvatarConfig | null): RestStyleId;
export declare function getTraits(seed?: string | number, overrides?: Partial<Traits>, options?: TraitOptions): Traits;
export declare function nameFor(seed?: string | number, config?: NameConfig | null): string;
export declare function nameDetails(seed?: string | number, config?: NameConfig | null): NameDetails;
