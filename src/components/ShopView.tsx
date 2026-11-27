import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Crown,
  Eye,
  Flame,
  Gift,
  Heart,
  Image as ImageIcon,
  Layers,
  Lock,
  Menu,
  RotateCcw,
  Search,
  Sparkles,
  Store,
  Volume2,
  X,
} from 'lucide-react';
import { BadgeArtwork } from './BadgesView';
import { playVoiceEntryEffect } from '../utils/soundEffects';
import {
  DirectMessageThread,
  NameplateId,
  ProfileFrameId,
  ShopBundle,
  ShopCollectionId,
  ThemeMode,
  UserProfile,
  VoiceEntryEffectId,
} from '../types/discord';
import {
  AvatarArtwork,
  AvatarDecorationRing,
  CollectorAvatarCore,
  GENERATED_ASSETS,
  NameplateRowDecor,
  NameplateStripBackground,
  OrbsCrystalIcon,
  PrimordialAppIcon,
  ProfileEffectAnimationOverlay,
  ProfileFrameArtwork,
  SafeImage,
  UserAvatar,
} from './DiscordArt';

interface ShopViewProps {
  user: UserProfile;
  bundles: ShopBundle[];
  dms: DirectMessageThread[];
  wishlistIds: string[];
  ownedBundleIds: string[];
  selectedBundle: ShopBundle | null;
  onSelectBundle: (bundle: ShopBundle | null) => void;
  onToggleWishlist: (bundleId: string) => void;
  onBuyBundle: (bundle: ShopBundle, useOrbs: boolean) => void;
  onEquipBundle: (bundle: ShopBundle) => void;
  onGiftBundle: (bundle: ShopBundle, recipientId: string, recipientName: string) => void;
  onBack: () => void;
  isOwner?: boolean;
  onOpenOwnerPanel?: () => void;
}

const getBundleArtUrl = (variant: ShopBundle['artVariant']): string | null => {
  switch (variant) {
    case 'miyabi':
      return GENERATED_ASSETS.shopMiyabiArt;
    case 'ellen':
      return GENERATED_ASSETS.shopEllenArt;
    case 'burnice':
      return GENERATED_ASSETS.shopBurniceArt;
    case 'deadpool':
    case 'wolverine':
      return GENERATED_ASSETS.deadpoolBanner;
    case 'dbd':
    case 'marcas-aranazos':
      return GENERATED_ASSETS.dbdBanner;
    case 'plantas':
    case 'trebol':
      return GENERATED_ASSETS.shopLofiPlants;
    case 'gato':
      return GENERATED_ASSETS.shopCozyCat;
    case 'almas':
      return GENERATED_ASSETS.shopTrappedSouls;
    case 'observador':
    case 'observador-marco':
      return GENERATED_ASSETS.shopObserverEyes;
    case 'pesadilla':
    case 'tentempie':
      return GENERATED_ASSETS.shopPesadillaArt;
    case 'acechador':
      return GENERATED_ASSETS.shopWaterStalkerArt;
    case 'pato':
      return GENERATED_ASSETS.shopPatoArt;
    case 'vader':
      return GENERATED_ASSETS.shopVaderArt;
    case 'gojo':
      return GENERATED_ASSETS.shopGojoArt;
    case 'sukuna':
      return GENERATED_ASSETS.shopSukunaArt;
    case 'yuji':
      return GENERATED_ASSETS.shopYujiArt;
    case 'cerbero':
      return GENERATED_ASSETS.shopCerberoArt;
    case 'llama':
      return GENERATED_ASSETS.shopLlamaInfernal;
    case 'rama':
      return GENERATED_ASSETS.shopRamaEnFlor;
    case 'condenacion':
    case 'marea-lluvia':
      return GENERATED_ASSETS.shopCondenacionEterna;
    case 'jugar':
      return GENERATED_ASSETS.shopVamosAJugar;
    case 'espectro':
    case 'espectro-marco':
    case 'ramas-desnudas':
      return GENERATED_ASSETS.shopEspectroArt;
    case 'grabado':
      return GENERATED_ASSETS.shopGrabadoJapones;
    case 'lobo':
    case 'luna-oscura':
    case 'luna-oscura-marco':
    case 'cuervos-luna':
      return GENERATED_ASSETS.shopLoboLuna;
    case 'dune':
      return GENERATED_ASSETS.duneBanner;
    case 'croma':
    case 'saqueo-arcoiris':
      return GENERATED_ASSETS.shopCromaArt;
    case 'orejas':
      return GENERATED_ASSETS.shopOrejasGato;
    case 'hombre-polilla':
    case 'polilla':
      return GENERATED_ASSETS.shopMothmanArt;
    case 'flores-luna':
    case 'flores-luna-marco':
    case 'jackalope':
      return GENERATED_ASSETS.shopMoonflowersArt;
    case 'cuernos':
    case 'diablo-jersey':
    case 'diablo-jersey-marco':
      return GENERATED_ASSETS.shopJerseyDevilArt;
    case 'fuegos-fatuos':
    case 'llorona':
      return GENERATED_ASSETS.shopLloronaArt;
    case 'el-ente':
    case 'el-ente-marco':
    case 'gancho':
    case 'calabazas':
      return GENERATED_ASSETS.shopDbdHookArt;
    case 'red-sangre':
      return GENERATED_ASSETS.shopDbdBloodwebArt;
    case 'hazlo-brillante':
    case 'luces-camara':
      return GENERATED_ASSETS.shopStardustGoldArt;
    case 'onda-cosmica':
      return GENERATED_ASSETS.shopLloronaArt;
    case 'conejito-fresero':
      return GENERATED_ASSETS.shopStrawberryBunnyArt;
    case 'mas-alla-boveda':
      return GENERATED_ASSETS.shopBannerBorderlands;
    case 'claptrap':
      return GENERATED_ASSETS.shopVaultDroidArt;
    case 'luna-mistica':
    case 'estrella-nocturna':
    case 'flores-lunares':
      return GENERATED_ASSETS.shopCelestialMoonArt;
    case 'jardin-secreto':
    case 'lirio':
      return GENERATED_ASSETS.shopBannerSecretGarden;
    case 'adorable':
      return GENERATED_ASSETS.shopBannerRawrXd;
    case 'random-xd':
    case 'scene-xd':
      return GENERATED_ASSETS.shopRawrSceneArt;
    case 'zorro-aurora-noir':
      return GENERATED_ASSETS.shopZorroNoirArt;
    case 'no-te-quito-ojo':
      return GENERATED_ASSETS.shopObserverEyes;
    case 'rabia-bunny':
      return GENERATED_ASSETS.shopRabiaBunnyArt;
    case 'garras-abisales':
      return GENERATED_ASSETS.shopGarrasAbisalesArt;
    case 'angel-caido':
      return GENERATED_ASSETS.shopAngelCaidoArt;
    default:
      return null;
  }
};

interface BundleThemeMeta {
  gradient: string;
  glow: string;
  stageBg: string;
}

const getBundleTheme = (variant: ShopBundle['artVariant']): BundleThemeMeta => {
  switch (variant) {
    case 'miyabi':
      return {
        gradient: 'from-[#071a24] via-[#0c111b] to-[#1a0a12]',
        glow: 'rgba(34, 211, 238, 0.36)',
        stageBg: '#070c12',
      };
    case 'ellen':
      return {
        gradient: 'from-[#161822] via-[#11131a] to-[#260b14]',
        glow: 'rgba(244, 63, 94, 0.34)',
        stageBg: '#0c0d12',
      };
    case 'burnice':
      return {
        gradient: 'from-[#241307] via-[#170e09] to-[#290b08]',
        glow: 'rgba(249, 115, 22, 0.38)',
        stageBg: '#110a07',
      };
    case 'plantas':
    case 'trebol':
    case 'jardin-secreto':
    case 'lirio':
      return {
        gradient: 'from-[#0b1f15] via-[#0a1714] to-[#121310]',
        glow: 'rgba(74, 222, 128, 0.34)',
        stageBg: '#09110d',
      };
    case 'croma':
    case 'saqueo-arcoiris':
      return {
        gradient: 'from-[#160b24] via-[#0d1024] to-[#081b24]',
        glow: 'rgba(192, 132, 252, 0.42)',
        stageBg: '#090a12',
      };
    case 'gato':
      return {
        gradient: 'from-[#231409] via-[#17100b] to-[#0e0c0a]',
        glow: 'rgba(251, 146, 60, 0.34)',
        stageBg: '#100c08',
      };
    case 'almas':
    case 'pesadilla':
    case 'espectro':
    case 'espectro-marco':
    case 'jugar':
    case 'observador':
    case 'observador-marco':
    case 'tentempie':
    case 'acechador':
    case 'zorro-aurora-noir':
    case 'no-te-quito-ojo':
    case 'rabia-bunny':
    case 'garras-abisales':
      return {
        gradient: 'from-[#151519] via-[#0c0c10] to-[#050507]',
        glow: 'rgba(228, 228, 231, 0.24)',
        stageBg: '#08080b',
      };
    case 'angel-caido':
      return {
        gradient: 'from-[#1c1336] via-[#0f0c1d] to-[#06060b]',
        glow: 'rgba(139, 92, 246, 0.42)',
        stageBg: '#090714',
      };
    case 'hombre-polilla':
    case 'polilla':
    case 'ramas-desnudas':
      return {
        gradient: 'from-[#17191f] via-[#0f1116] to-[#07080a]',
        glow: 'rgba(239, 68, 68, 0.28)',
        stageBg: '#0a0b0e',
      };
    case 'flores-luna':
    case 'flores-luna-marco':
    case 'jackalope':
      return {
        gradient: 'from-[#111e14] via-[#0c140e] to-[#070a08]',
        glow: 'rgba(163, 230, 53, 0.34)',
        stageBg: '#09100b',
      };
    case 'cuernos':
    case 'diablo-jersey':
    case 'diablo-jersey-marco':
      return {
        gradient: 'from-[#161c24] via-[#0d1218] to-[#07090d]',
        glow: 'rgba(148, 163, 184, 0.32)',
        stageBg: '#090c10',
      };
    case 'fuegos-fatuos':
    case 'llorona':
    case 'onda-cosmica':
      return {
        gradient: 'from-[#082220] via-[#0a1617] to-[#06090b]',
        glow: 'rgba(45, 212, 191, 0.42)',
        stageBg: '#071111',
      };
    case 'el-ente':
    case 'el-ente-marco':
    case 'gancho':
    case 'calabazas':
    case 'dbd':
      return {
        gradient: 'from-[#281107] via-[#150b07] to-[#080504]',
        glow: 'rgba(249, 115, 22, 0.42)',
        stageBg: '#120805',
      };
    case 'red-sangre':
    case 'marcas-aranazos':
      return {
        gradient: 'from-[#2a080c] via-[#170609] to-[#070305]',
        glow: 'rgba(239, 68, 68, 0.45)',
        stageBg: '#110406',
      };
    case 'hazlo-brillante':
    case 'luces-camara':
    case 'mas-alla-boveda':
    case 'claptrap':
      return {
        gradient: 'from-[#261607] via-[#170f0b] to-[#0b080e]',
        glow: 'rgba(251, 191, 36, 0.42)',
        stageBg: '#110b08',
      };
    case 'conejito-fresero':
      return {
        gradient: 'from-[#2c101d] via-[#180c14] to-[#0b070b]',
        glow: 'rgba(244, 114, 182, 0.42)',
        stageBg: '#140810',
      };
    case 'luna-mistica':
    case 'estrella-nocturna':
    case 'flores-lunares':
      return {
        gradient: 'from-[#121633] via-[#18102c] to-[#080914]',
        glow: 'rgba(139, 92, 246, 0.42)',
        stageBg: '#090b1a',
      };
    case 'adorable':
    case 'random-xd':
    case 'scene-xd':
      return {
        gradient: 'from-[#250a28] via-[#150c20] to-[#09120b]',
        glow: 'rgba(236, 72, 153, 0.42)',
        stageBg: '#120816',
      };
    case 'gojo':
      return {
        gradient: 'from-[#07192b] via-[#110e29] to-[#090b14]',
        glow: 'rgba(56, 189, 248, 0.42)',
        stageBg: '#070b14',
      };
    case 'sukuna':
      return {
        gradient: 'from-[#2a0909] via-[#1a0a07] to-[#090506]',
        glow: 'rgba(239, 68, 68, 0.42)',
        stageBg: '#100606',
      };
    case 'yuji':
      return {
        gradient: 'from-[#260912] via-[#19080f] to-[#090507]',
        glow: 'rgba(251, 113, 133, 0.38)',
        stageBg: '#10060a',
      };
    case 'cerbero':
    case 'llama':
      return {
        gradient: 'from-[#1f0729] via-[#13071c] to-[#08040c]',
        glow: 'rgba(236, 72, 153, 0.42)',
        stageBg: '#0e0614',
      };
    case 'lobo':
    case 'luna-oscura':
    case 'luna-oscura-marco':
    case 'cuervos-luna':
      return {
        gradient: 'from-[#1a0e2e] via-[#110d26] to-[#090b16]',
        glow: 'rgba(192, 132, 252, 0.38)',
        stageBg: '#0b0916',
      };
    case 'grabado':
      return {
        gradient: 'from-[#1e1d1b] via-[#131312] to-[#090909]',
        glow: 'rgba(244, 114, 182, 0.25)',
        stageBg: '#0e0e0e',
      };
    case 'pato':
      return {
        gradient: 'from-[#0284c7] via-[#0ea5e9] to-[#0369a1]',
        glow: 'rgba(56, 189, 248, 0.45)',
        stageBg: '#0c4a6e',
      };
    case 'vader':
      return {
        gradient: 'from-[#24080a] via-[#120a0d] to-[#08080a]',
        glow: 'rgba(220, 38, 38, 0.36)',
        stageBg: '#0d0708',
      };
    case 'rama':
      return {
        gradient: 'from-[#241216] via-[#160f12] to-[#0b090b]',
        glow: 'rgba(251, 113, 133, 0.3)',
        stageBg: '#110b0e',
      };
    case 'condenacion':
    case 'marea-lluvia':
      return {
        gradient: 'from-[#081d24] via-[#0a131a] to-[#06090d]',
        glow: 'rgba(34, 211, 238, 0.36)',
        stageBg: '#060c10',
      };
    case 'orejas':
      return {
        gradient: 'from-[#1a1624] via-[#12111a] to-[#09090e]',
        glow: 'rgba(249, 168, 212, 0.32)',
        stageBg: '#0d0c13',
      };
    case 'dune':
      return {
        gradient: 'from-[#26180a] via-[#16110d] to-[#0b0a09]',
        glow: 'rgba(245, 158, 11, 0.32)',
        stageBg: '#120d08',
      };
    case 'marco-lavanda':
    case 'voz-aurora':
    case 'insignia-pionero':
      return {
        gradient: 'from-[#1f1038] via-[#140d26] to-[#0a0814]',
        glow: 'rgba(168, 85, 247, 0.42)',
        stageBg: '#0f0a1c',
      };
    case 'tema-cyber':
    case 'voz-warp':
      return {
        gradient: 'from-[#071f2e] via-[#0c1524] to-[#060b14]',
        glow: 'rgba(6, 182, 212, 0.45)',
        stageBg: '#08101c',
      };
    case 'tema-emerald':
      return {
        gradient: 'from-[#092419] via-[#0e1c16] to-[#060e0a]',
        glow: 'rgba(16, 185, 129, 0.44)',
        stageBg: '#0a1611',
      };
    case 'tema-crimson':
    case 'voz-bass':
      return {
        gradient: 'from-[#2e0b14] via-[#1e0f14] to-[#0c0608]',
        glow: 'rgba(225, 29, 72, 0.45)',
        stageBg: '#160a0e',
      };
    case 'voz-arcade':
      return {
        gradient: 'from-[#291a06] via-[#1a1207] to-[#0d0905]',
        glow: 'rgba(245, 158, 11, 0.44)',
        stageBg: '#120c05',
      };
    default:
      return {
        gradient: 'from-slate-900 to-zinc-950',
        glow: 'rgba(88, 101, 242, 0.28)',
        stageBg: '#0c0d12',
      };
  }
};

const getCategoryLabel = (category: ShopBundle['category']): string => {
  switch (category) {
    case 'personalizacion':
      return 'Personalización';
    case 'anime':
      return 'Anime';
    case 'horror':
      return 'Night Terrors';
    case 'folklore':
      return 'Dark Folklore';
    case 'fantasia':
      return 'Fantasía';
    case 'lofi':
      return 'Lofi';
    case 'estilo':
      return 'Estilo';
    case 'zzz':
      return 'Zenless Zone Zero';
    case 'marvel':
      return 'Marvel';
    case 'dbd':
      return 'Dead by Daylight';
    case 'bonanza':
      return 'Nameplate Bonanza';
    case 'borderlands':
      return 'Borderlands 4';
    case 'celestial':
      return 'Celestial';
    case 'garden':
      return 'Secret Garden';
    case 'rawr':
      return 'Rawr xD';
    case 'banners':
      return 'Banner';
    default:
      return 'Colección';
  }
};

interface CollectionMeta {
  id: ShopCollectionId;
  title: string;
  subtitle: string;
  backdropUrl: string;
  accentGradient: string;
  titleStyleClass: string;
}

const COLLECTION_META: Record<ShopCollectionId, CollectionMeta> = {
  'dark-mode-friday': {
    id: 'dark-mode-friday',
    title: 'DARK MODE FRIDAY',
    subtitle: 'Rabia Dark Mode, No me sueltes, Zorro noir, No te quito ojo y Nunca más',
    backdropUrl: GENERATED_ASSETS.shopAngelCaidoArt,
    accentGradient: 'from-zinc-950/95 via-zinc-900/80 to-black/95',
    titleStyleClass: 'font-display font-black italic tracking-tighter uppercase text-white drop-shadow-[0_2px_14px_rgba(255,255,255,0.45)]',
  },
  'night-terrors': {
    id: 'night-terrors',
    title: 'NIGHT TERRORS',
    subtitle: 'Pesadillas en blanco y negro, ojos abisales y marcos espectrales',
    backdropUrl: GENERATED_ASSETS.shopObserverEyes,
    accentGradient: 'from-zinc-950/95 via-zinc-900/75 to-black/95',
    titleStyleClass: 'font-display font-black italic tracking-tighter uppercase text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.35)]',
  },
  'dark-folklore': {
    id: 'dark-folklore',
    title: 'DARK FOLKLORE',
    subtitle: 'Leyendas del bosque nocturno, flores de luna y criaturas crípticas',
    backdropUrl: GENERATED_ASSETS.shopMoonflowersArt,
    accentGradient: 'from-[#0d1c17]/95 via-[#0a1312]/80 to-[#060908]/95',
    titleStyleClass: 'font-display font-extrabold tracking-[0.14em] uppercase text-emerald-100 drop-shadow-[0_2px_12px_rgba(110,231,183,0.35)]',
  },
  dbd: {
    id: 'dbd',
    title: 'DEAD BY DAYLIGHT',
    subtitle: 'Colección oficial de El Ente, Red de sangre y Luna oscura',
    backdropUrl: GENERATED_ASSETS.dbdBanner,
    accentGradient: 'from-[#280b07]/95 via-[#180a08]/80 to-[#090505]/95',
    titleStyleClass: 'font-display font-black tracking-tight uppercase text-orange-100 drop-shadow-[0_2px_14px_rgba(249,115,22,0.45)]',
  },
  stardust: {
    id: 'stardust',
    title: 'Stardust',
    subtitle: 'Aros de polvo estelar dorado, neón esmeralda y destellos cósmicos',
    backdropUrl: GENERATED_ASSETS.shopStardustGoldArt,
    accentGradient: 'from-[#231407]/95 via-[#0f1713]/80 to-[#08090d]/95',
    titleStyleClass: 'font-display font-black italic tracking-wide text-amber-200 drop-shadow-[0_2px_12px_rgba(251,191,36,0.45)]',
  },
  'nameplate-bonanza': {
    id: 'nameplate-bonanza',
    title: 'NAMEPLATE BONANZA!',
    subtitle: 'Placas vibrantes animadas para destacar en cualquier servidor',
    backdropUrl: GENERATED_ASSETS.shopBannerBonanza,
    accentGradient: 'from-fuchsia-950/90 via-purple-950/80 to-[#0b0814]/95',
    titleStyleClass: 'font-display font-black italic tracking-tight uppercase text-fuchsia-200 drop-shadow-[0_2px_14px_rgba(217,70,239,0.55)]',
  },
  borderlands: {
    id: 'borderlands',
    title: 'BORDERLANDS 4',
    subtitle: 'Saqueo legendario, portales de la Cámara y Claptrap en acción',
    backdropUrl: GENERATED_ASSETS.shopBannerBorderlands,
    accentGradient: 'from-[#261408]/90 via-[#151125]/80 to-[#08090f]/95',
    titleStyleClass: 'font-display font-black italic tracking-tight uppercase text-yellow-300 drop-shadow-[0_2px_12px_rgba(250,204,21,0.45)]',
  },
  celestial: {
    id: 'celestial',
    title: 'Celestial & Nocturno',
    subtitle: 'Constelaciones violetas, lunas místicas y flores nocturnas',
    backdropUrl: GENERATED_ASSETS.shopCelestialMoonArt,
    accentGradient: 'from-[#161233]/95 via-[#130f26]/80 to-[#070812]/95',
    titleStyleClass: 'font-display font-black tracking-wide text-indigo-100 drop-shadow-[0_2px_12px_rgba(129,140,248,0.45)]',
  },
  'secret-garden': {
    id: 'secret-garden',
    title: 'Secret Garden',
    subtitle: 'Estanques tranquilos, lirios del valle y tréboles de la suerte',
    backdropUrl: GENERATED_ASSETS.shopBannerSecretGarden,
    accentGradient: 'from-[#0d2219]/95 via-[#091815]/80 to-[#060c0a]/95',
    titleStyleClass: 'font-display font-extrabold tracking-tight text-lime-200 drop-shadow-[0_2px_12px_rgba(163,230,53,0.38)]',
  },
  'rawr-xd': {
    id: 'rawr-xd',
    title: 'Rawr xD',
    subtitle: 'Estética scene, neón fucsia, calaveras punk y nostalgia 2008',
    backdropUrl: GENERATED_ASSETS.shopBannerRawrXd,
    accentGradient: 'from-[#2a0b2c]/90 via-[#140e1c]/80 to-[#08120a]/95',
    titleStyleClass: 'font-display font-black italic tracking-tight text-pink-200 drop-shadow-[0_2px_14px_rgba(244,114,182,0.5)]',
  },
  anime: {
    id: 'anime',
    title: 'Anime & Shonen',
    subtitle: 'Jujutsu Kaisen, grabado sumi-e y técnicas malditas',
    backdropUrl: GENERATED_ASSETS.shopGojoArt,
    accentGradient: 'from-[#0a182d]/95 via-[#1c0c18]/80 to-[#07080d]/95',
    titleStyleClass: 'font-display font-black tracking-tight uppercase text-sky-200',
  },
  lofi: {
    id: 'lofi',
    title: 'Vibras lofi',
    subtitle: 'Plantas de invernadero, gatitos cómodos, pato zen y ondas cromáticas',
    backdropUrl: GENERATED_ASSETS.shopLofiPlants,
    accentGradient: 'from-[#0d2116]/95 via-[#131116]/80 to-[#090a0d]/95',
    titleStyleClass: 'font-display font-bold tracking-tight text-emerald-100',
  },
  zzz: {
    id: 'zzz',
    title: 'Zenless Zone Zero',
    subtitle: 'Agentes de New Eridu: Hoshimi Miyabi, Ellen Joe y Burnice White',
    backdropUrl: GENERATED_ASSETS.zzzEllenBanner,
    accentGradient: 'from-[#081d24]/95 via-[#180d14]/80 to-[#08090d]/95',
    titleStyleClass: 'font-display font-black tracking-tight uppercase text-teal-200',
  },
  marvel: {
    id: 'marvel',
    title: 'Marvel Studios',
    subtitle: 'Colección especial Deadpool & Wolverine',
    backdropUrl: GENERATED_ASSETS.deadpoolBanner,
    accentGradient: 'from-[#2b090b]/95 via-[#1b1408]/80 to-[#09090b]/95',
    titleStyleClass: 'font-display font-black italic uppercase text-red-200',
  },
  banners: {
    id: 'banners',
    title: 'Banners de perfil',
    subtitle: 'Fondos panorámicos de alta definición para la cabecera de tu perfil',
    backdropUrl: GENERATED_ASSETS.shopCelestialMoonArt,
    accentGradient: 'from-[#1b0e36]/95 via-[#110a24]/80 to-[#08090d]/95',
    titleStyleClass: 'font-display font-black tracking-tight text-white',
  },
};

const ThematicBundleArtwork: React.FC<{
  variant: ShopBundle['artVariant'];
  accentHex?: string;
}> = ({ variant, accentHex }) => {
  const artUrl = getBundleArtUrl(variant);
  const theme = getBundleTheme(variant);
  if (artUrl) {
    return (
      <SafeImage
        src={artUrl}
        alt=""
        fallbackGradient={theme.gradient}
        className="w-full h-full object-cover"
      />
    );
  }

  return (
    <div
      className={`w-full h-full bg-gradient-to-br ${theme.gradient}`}
      style={accentHex ? { backgroundColor: accentHex } : undefined}
    />
  );
};

/* Custom Bespoke Vector Emblem per Voice Entry Effect */
const VoiceEffectEmblem: React.FC<{
  effectId?: VoiceEntryEffectId;
  accent: string;
  sizeClass?: string;
}> = ({ effectId, accent, sizeClass = 'w-7 h-7' }) => {
  switch (effectId) {
    case 'arcade-chime':
      return (
        <svg viewBox="0 0 32 32" className={sizeClass} fill="none">
          <path
            d="M16 3l3.2 7.2L27 11.5l-5.6 5.4 1.4 7.7L16 21l-6.8 3.6 1.4-7.7L5 11.5l7.8-1.3L16 3z"
            fill="#fef08a"
            stroke="#fff"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <rect x="12.5" y="12.5" width="7" height="7" rx="1.5" fill={accent} />
        </svg>
      );
    case 'cyber-warp':
      return (
        <svg viewBox="0 0 32 32" className={sizeClass} fill="none">
          <circle cx="16" cy="16" r="11" stroke="#67e8f9" strokeWidth="1.8" strokeDasharray="5 3" />
          <circle cx="16" cy="16" r="7" stroke="#fff" strokeWidth="1.6" />
          <path d="M16 5v5M16 22v5M5 16h5M22 16h5" stroke="#a5f3fc" strokeWidth="1.6" strokeLinecap="round" />
          <circle cx="16" cy="16" r="3" fill="#fff" />
        </svg>
      );
    case 'aurora-bloom':
      return (
        <svg viewBox="0 0 32 32" className={sizeClass} fill="none">
          <path
            d="M4 20c4-8 8-12 12-4s8 4 12-4"
            stroke="#e9d5ff"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M5 14c4-6 8-8 11-2s7 2 11-4"
            stroke="#67e8f9"
            strokeWidth="1.6"
            strokeLinecap="round"
            opacity="0.85"
          />
          <circle cx="16" cy="23" r="2.2" fill="#f5d0fe" />
        </svg>
      );
    case 'bass-drop':
      return (
        <svg viewBox="0 0 32 32" className={sizeClass} fill="none">
          <circle cx="16" cy="16" r="11" stroke="#fda4af" strokeWidth="1.8" />
          <circle cx="16" cy="16" r="6.5" fill={accent} fillOpacity="0.45" stroke="#fff" strokeWidth="1.4" />
          <path d="M17.5 8.5L12.5 17h4l-1.5 6.5 5-8.5h-4l1.5-6.5z" fill="#fff" />
        </svg>
      );
    default:
      return <Volume2 className={`${sizeClass} text-white`} />;
  }
};

/* Miniature Interactive App Window Replica for UI Theme Previews */
const UiThemeMiniWindow: React.FC<{
  themeId: ThemeMode;
  accentOverride?: string;
  compact?: boolean;
}> = ({ themeId, accentOverride, compact = true }) => {
  const palette =
    themeId === 'emerald'
      ? {
          shell: '#07140e',
          rail: '#040d09',
          sidebar: '#0a1c14',
          accent: accentOverride || '#10b981',
          accentSoft: 'rgba(16,185,129,0.22)',
          badgeText: '#a7f3d0',
        }
      : themeId === 'crimson'
      ? {
          shell: '#16070c',
          rail: '#0d0407',
          sidebar: '#1f0b12',
          accent: accentOverride || '#e11d48',
          accentSoft: 'rgba(225,29,72,0.24)',
          badgeText: '#fecdd3',
        }
      : {
          shell: '#06111c',
          rail: '#040a12',
          sidebar: '#0a1929',
          accent: accentOverride || '#06b6d4',
          accentSoft: 'rgba(6,182,212,0.22)',
          badgeText: '#a5f3fc',
        };

  return (
    <div
      className={`w-full rounded-xl border border-white/22 overflow-hidden shadow-[0_20px_44px_rgba(0,0,0,0.88)] flex transition-transform duration-300 ${
        compact ? 'h-[86%] group-hover:scale-[1.03]' : 'h-40 max-w-xs'
      }`}
      style={{ backgroundColor: palette.shell }}
    >
      {/* Server Rail */}
      <div
        className="w-8 h-full border-r border-white/10 flex flex-col items-center py-2 gap-1.5 shrink-0"
        style={{ backgroundColor: palette.rail }}
      >
        <div
          className="w-4.5 h-4.5 rounded-lg flex items-center justify-center shadow-md"
          style={{ backgroundColor: palette.accent, boxShadow: `0 0 12px ${palette.accent}66` }}
        >
          <PrimordialAppIcon className="w-3 h-3 text-white" />
        </div>
        <span className="w-3.5 h-[1px] bg-white/15" />
        <span className="w-4 h-4 rounded-full bg-white/18 border border-white/15" />
        <span className="w-4 h-4 rounded-full bg-white/12" />
        <span className="w-4 h-4 rounded-full bg-white/10" />
      </div>

      {/* Channel List */}
      <div
        className={`${compact ? 'w-[72px]' : 'w-24'} h-full border-r border-white/10 p-1.5 flex flex-col justify-between shrink-0`}
        style={{ backgroundColor: palette.sidebar }}
      >
        <div className="space-y-1">
          <div className="px-1 py-0.5 text-[7.5px] font-display font-extrabold tracking-wide text-white/80 truncate border-b border-white/10">
            Primordial
          </div>
          <div
            className="px-1.5 py-0.5 rounded text-[7.5px] font-semibold flex items-center gap-1 truncate"
            style={{ backgroundColor: palette.accentSoft, color: palette.badgeText }}
          >
            <span>#</span>
            <span>general</span>
          </div>
          <div className="px-1.5 py-0.5 text-[7.5px] text-white/45 truncate"># colección</div>
          <div className="px-1.5 py-0.5 text-[7.5px] text-white/40 truncate">🔊 sala-voz</div>
        </div>
        <div className="h-4 rounded bg-black/35 border border-white/10 px-1 flex items-center gap-1">
          <span className="w-2 h-2 rounded-full bg-[#23a55a] shrink-0" />
          <span className="h-1 w-8 rounded-full bg-white/40" />
        </div>
      </div>

      {/* Chat Feed */}
      <div className="flex-1 p-2 flex flex-col justify-between min-w-0">
        <div className="flex items-center justify-between border-b border-white/10 pb-1">
          <span className="text-[8px] font-bold text-white/85 truncate"># general</span>
          <span
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: palette.accent, boxShadow: `0 0 8px ${palette.accent}` }}
          />
        </div>

        <div className="space-y-1.5 my-auto py-1">
          <div className="flex items-start gap-1.5">
            <span
              className="w-3.5 h-3.5 rounded-full shrink-0 border border-white/25"
              style={{ backgroundColor: palette.accent }}
            />
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="h-1.5 w-10 rounded-full" style={{ backgroundColor: palette.badgeText }} />
              <div className="h-1.5 w-full rounded-full bg-white/25" />
            </div>
          </div>
          <div className="flex items-start gap-1.5">
            <span className="w-3.5 h-3.5 rounded-full shrink-0 bg-white/20 border border-white/15" />
            <div className="min-w-0 flex-1 space-y-0.5">
              <div className="h-1.5 w-8 rounded-full bg-white/55" />
              <div className="h-1.5 w-4/5 rounded-full bg-white/18" />
            </div>
          </div>
        </div>

        <div
          className="h-5 rounded-md border px-1.5 flex items-center justify-between"
          style={{
            backgroundColor: 'rgba(0,0,0,0.34)',
            borderColor: `${palette.accent}55`,
          }}
        >
          <span className="text-[7px] text-white/55 truncate">Mensaje en #general</span>
          <span className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ backgroundColor: palette.accent }} />
        </div>
      </div>
    </div>
  );
};

/* Museum-Grade Collectible Stage Renderer for Shop Cards (4:3 uniform aspect) */
const CollectibleCardStage: React.FC<{
  bundle: ShopBundle;
  activeSwatch?: string;
}> = ({ bundle, activeSwatch }) => {
  const artUrl = getBundleArtUrl(bundle.artVariant);
  const theme = getBundleTheme(bundle.artVariant);
  const firstDeco = bundle.items.find((i) => i.decorationId)?.decorationId;
  const nameplateItem = bundle.items.find((i) => i.nameplateId);
  const frameItem = bundle.items.find((i) => i.profileFrameId);
  const effectItem = bundle.items.find((i) => i.profileEffectId);
  const glowColor = activeSwatch ? `${activeSwatch}66` : theme.glow;

  /* 1. Standalone Profile Banner Stage */
  if (bundle.category === 'banners' && artUrl) {
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#08090d]">
        <img
          src={artUrl}
          alt={bundle.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-black/15 to-black/15" />
        {/* Specular Diagonal Sweep */}
        <div
          className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-700 pointer-events-none -translate-x-full group-hover:translate-x-full"
          style={{
            background:
              'linear-gradient(115deg, transparent 30%, rgba(255,255,255,0.16) 50%, transparent 70%)',
          }}
        />
        <div className="absolute bottom-2.5 left-2.5 right-2.5 z-10 rounded-xl bg-black/55 backdrop-blur-md border border-white/15 px-2.5 py-2 flex items-center gap-2.5 shadow-xl">
          <div className="w-9 h-9 rounded-full bg-[#0c0d12] p-0.5 border border-white/35 shrink-0 relative shadow-lg">
            <div className="w-full h-full rounded-full overflow-hidden">
              <CollectorAvatarCore
                variant={bundle.artVariant}
                accentColor={activeSwatch}
                fallbackArtUrl={artUrl}
              />
            </div>
            <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#23a55a] border-2 border-[#0c0d12]" />
          </div>
          <div className="min-w-0 flex-1">
            <p className="text-[11px] font-display font-bold text-white truncate">
              {bundle.shortTitle || bundle.title}
            </p>
            <p className="text-[9.5px] text-zinc-300/80 truncate">Banner de cabecera HD</p>
          </div>
        </div>
      </div>
    );
  }

  /* 2. Signature Full-Scene Pond Stage for Avatar Deco "el mismo pato" */
  if (bundle.id === 'bundle-pato') {
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0c4a6e]">
        <SafeImage
          src={GENERATED_ASSETS.shopPatoArt}
          alt={bundle.title}
          fallbackGradient={theme.gradient}
          className="absolute inset-0 w-full h-full object-cover object-right transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(90deg, rgba(12,74,110,0.88) 0%, rgba(56,189,248,0.28) 48%, transparent 78%)',
          }}
        />
        {/* Sunlit Water Ripples */}
        <div className="absolute left-1 bottom-1 w-24 h-24 rounded-full border border-sky-200/35 pointer-events-none animate-pulse" />
        <div className="absolute -left-1.5 -bottom-1.5 w-28 h-28 rounded-full border border-cyan-100/20 pointer-events-none" />
        <div className="absolute left-4 bottom-4 z-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-106">
          <div className="w-[70px] h-[70px] rounded-full bg-sky-950/65 border-2 border-white/55 overflow-hidden shadow-[0_10px_28px_rgba(3,105,161,0.75)]">
            <CollectorAvatarCore
              variant={bundle.artVariant}
              accentColor={activeSwatch}
              fallbackArtUrl={artUrl}
            />
          </div>
        </div>
      </div>
    );
  }

  /* 3. Standalone Profile Frame ("Marco de perfil") Stage */
  if (bundle.items.length === 1 && frameItem?.profileFrameId) {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} flex items-end justify-center px-4 pt-6 pb-3`}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-90"
          style={{
            background: `radial-gradient(circle at 50% 35%, ${glowColor} 0%, rgba(10,11,16,0.72) 56%, rgba(5,6,9,0.98) 100%)`,
          }}
        />
        <div
          className="absolute -top-10 w-44 h-44 rounded-full blur-2xl opacity-35 pointer-events-none anim-spotlight"
          style={{ background: `radial-gradient(circle, ${activeSwatch || '#ffffff'} 0%, transparent 70%)` }}
        />
        <div className="relative w-[76%] h-[83%] rounded-xl bg-gradient-to-b from-[#1b1d28] to-[#0f1016] border border-white/20 shadow-[0_22px_44px_rgba(0,0,0,0.92)] transition-transform duration-300 group-hover:scale-[1.03]">
          <div className="h-[42%] w-full rounded-t-xl bg-gradient-to-r from-[#272a36] to-[#1f222d] border-b border-white/12 overflow-hidden relative">
            {artUrl && (
              <img
                src={artUrl}
                alt=""
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-70"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-[#161822]/75 to-transparent" />
          </div>
          <div className="px-2.5 -mt-4 relative z-10 flex items-center gap-2">
            <div className="w-8.5 h-8.5 rounded-full bg-[#16171e] border-2 border-[#16171e] relative shadow-md">
              <div className="w-full h-full rounded-full overflow-hidden">
                <CollectorAvatarCore
                  variant={bundle.artVariant}
                  accentColor={activeSwatch}
                  fallbackArtUrl={artUrl}
                />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#23a55a] border-2 border-[#16171e]" />
            </div>
          </div>
          <div className="px-2.5 pt-1.5 space-y-1">
            <p className="text-[10.5px] font-display font-bold text-white/95 truncate">
              {bundle.shortTitle || bundle.title}
            </p>
            <div className="h-1.5 w-20 rounded-full bg-white/15" />
          </div>
          <ProfileFrameArtwork frame={frameItem.profileFrameId} accentColor={activeSwatch} />
        </div>
      </div>
    );
  }

  /* 4. Authentic Member-List Nameplate Stage */
  if (bundle.items.length === 1 && nameplateItem?.nameplateId) {
    const plateId: NameplateId = nameplateItem.nameplateId;
    const isLightPlate = plateId === 'rama';
    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden p-3.5 flex flex-col justify-center gap-2 bg-[#0d0e14]">
        <div
          className="absolute inset-0 pointer-events-none opacity-80"
          style={{
            background: `radial-gradient(circle at 55% 50%, ${glowColor}, transparent 72%)`,
          }}
        />
        {/* Muted member row above */}
        <div className="relative z-10 flex items-center gap-2 opacity-35 px-2.5">
          <div className="w-5 h-5 rounded-full bg-zinc-700/80 border border-white/10 shrink-0 relative">
            <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-zinc-400" />
          </div>
          <span className="text-[10px] font-medium text-white/60">Kael</span>
        </div>

        {/* Hero beveled nameplate strip */}
        <div className="relative z-10 h-14 rounded-xl overflow-hidden border border-white/25 shadow-[0_14px_30px_rgba(0,0,0,0.75)] flex items-center justify-between px-2.5 bg-[#171822] anim-shimmer group-hover:scale-[1.025] transition-transform duration-300">
          <NameplateStripBackground nameplate={plateId} accentColor={activeSwatch} />
          <div className="relative z-10 flex items-center gap-2 min-w-0">
            <span className="w-7 h-7 rounded-full bg-black/55 border border-white/45 shrink-0 relative shadow">
              <span className="block w-full h-full rounded-full overflow-hidden">
                <CollectorAvatarCore
                  variant={bundle.artVariant}
                  accentColor={activeSwatch}
                  fallbackArtUrl={artUrl}
                />
              </span>
              <span className="absolute -bottom-0.5 -right-0.5 w-2 h-2 rounded-full bg-[#23a55a] border border-black" />
            </span>
            <span
              className={`text-[11.5px] font-display font-bold truncate drop-shadow ${
                isLightPlate ? 'text-zinc-900' : 'text-white'
              }`}
            >
              {bundle.shortTitle || bundle.title}
            </span>
          </div>
          <NameplateRowDecor nameplate={plateId} />
        </div>

        {/* Muted member row below */}
        <div className="relative z-10 flex items-center gap-2 opacity-35 px-2.5">
          <div className="w-5 h-5 rounded-full bg-zinc-700/80 border border-white/10 shrink-0 relative">
            <span className="absolute -bottom-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-[#23a55a]" />
          </div>
          <span className="text-[10px] font-medium text-white/60">Nyx</span>
        </div>
      </div>
    );
  }

  /* 5. Centered Studio Avatar Decoration Pedestal Stage */
  if (bundle.items.length === 1 && firstDeco) {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${glowColor} 0%, rgba(10,11,16,0.72) 56%, rgba(5,5,8,0.98) 100%)`,
          }}
        />
        {/* Studio spotlight cone */}
        <div
          className="absolute -top-8 w-40 h-40 rounded-full blur-2xl opacity-35 pointer-events-none anim-spotlight"
          style={{ background: `radial-gradient(circle, ${activeSwatch || '#ffffff'} 0%, transparent 72%)` }}
        />
        {/* Dual Precision Orbital Rings */}
        <div className="absolute w-38 h-38 rounded-full border border-dashed border-white/[0.11] pointer-events-none transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12" />
        <div className="absolute w-31 h-31 rounded-full border border-white/[0.08] pointer-events-none transition-transform duration-500 group-hover:scale-105" />
        {/* Pedestal floor reflection */}
        <div
          className="absolute bottom-3 w-28 h-4 rounded-full blur-md opacity-45 pointer-events-none"
          style={{ backgroundColor: activeSwatch || theme.glow }}
        />
        <div
          className="absolute w-32 h-32 rounded-full blur-2xl opacity-55 transition-all duration-300 group-hover:opacity-80 pointer-events-none"
          style={{ backgroundColor: activeSwatch || theme.glow }}
        />

        <div className="relative z-10 flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-108">
          <div className="w-[78px] h-[78px] rounded-full border border-white/30 shadow-[0_14px_34px_rgba(0,0,0,0.94)] overflow-hidden relative bg-[#0c0d13]">
            <CollectorAvatarCore
              variant={bundle.artVariant}
              accentColor={activeSwatch}
              fallbackArtUrl={artUrl}
            />
          </div>
          <AvatarDecorationRing decoration={firstDeco} accentColor={activeSwatch} />
        </div>
      </div>
    );
  }

  /* 6. Single Profile Effect Showcase Stage (Live Ambient Particles & Kinetic Slashes) */
  if (bundle.items.length === 1 && effectItem) {
    const isCrimsonMoon =
      effectItem.profileEffectId === 'cuervos-luna' && activeSwatch === '#ef4444';
    const isGreenMoonflowers =
      effectItem.profileEffectId === 'flores-luna' && activeSwatch === '#4ade80';

    return (
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-[#0a0a0e]">
        <div
          className="w-full h-full transition-transform duration-500 ease-out group-hover:scale-105"
          style={{
            filter: isCrimsonMoon
              ? 'hue-rotate(105deg) saturate(1.5)'
              : isGreenMoonflowers
              ? 'hue-rotate(30deg) saturate(1.3)'
              : undefined,
          }}
        >
          <ThematicBundleArtwork variant={bundle.artVariant} />
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-[#090a0f] via-black/30 to-black/20" />
        <div className="absolute inset-x-3.5 bottom-3 top-6 rounded-xl border border-white/18 bg-[#0b0c12]/60 backdrop-blur-[2px] pointer-events-none flex flex-col justify-end p-2.5 overflow-hidden shadow-2xl">
          <ProfileEffectAnimationOverlay
            effect={effectItem.profileEffectId}
            playKey={bundle.id}
            ambient
          />
          <div className="relative z-10 flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-[#1e1f27]/95 border border-white/35 relative shrink-0 shadow">
              <div className="w-full h-full rounded-full overflow-hidden">
                <CollectorAvatarCore
                  variant={bundle.artVariant}
                  accentColor={activeSwatch}
                  fallbackArtUrl={artUrl}
                />
              </div>
              <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#23a55a] border-2 border-[#1e1f27]" />
            </div>
            <div className="min-w-0 flex-1">
              <p className="text-[10.5px] font-display font-bold text-white truncate drop-shadow">
                {bundle.shortTitle || bundle.title}
              </p>
              <div className="h-1 w-16 rounded-full bg-white/25 mt-1" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  /* 6b. UI Interface Theme Stage */
  const themeItem = bundle.items.find((i) => i.kind === 'Tema de interfaz' && i.uiThemeId);
  if (bundle.items.length === 1 && themeItem?.uiThemeId) {
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} p-3 flex items-center justify-center`}
      >
        <div
          className="absolute inset-0 pointer-events-none opacity-80"
          style={{
            background: `radial-gradient(circle at 50% 45%, ${glowColor} 0%, transparent 72%)`,
          }}
        />
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <UiThemeMiniWindow themeId={themeItem.uiThemeId} accentOverride={activeSwatch} compact />
        </div>
      </div>
    );
  }

  /* 6c. Voice Entry Effect Stage (Acoustic Studio with Pulsing Rings + Animated Equalizer) */
  const voiceItem = bundle.items.find(
    (i) => i.kind === 'Efecto de entrada de voz' && i.voiceEntryEffectId
  );
  if (bundle.items.length === 1 && voiceItem) {
    const accent = activeSwatch || '#a855f7';
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} flex flex-col items-center justify-center gap-3`}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 42%, ${accent}45 0%, rgba(7,8,12,0.88) 74%)`,
          }}
        />
        {/* Pulsing Acoustic Wave Rings */}
        <div className="relative flex items-center justify-center">
          <span
            className="absolute w-20 h-20 rounded-full border pointer-events-none anim-ring-aura"
            style={{ borderColor: `${accent}88` }}
          />
          <span
            className="absolute w-28 h-28 rounded-full border pointer-events-none anim-ring-aura"
            style={{ borderColor: `${accent}44`, animationDelay: '0.8s' }}
          />
          <div
            className="relative z-10 w-14 h-14 rounded-2xl border border-white/30 flex items-center justify-center shadow-2xl transition-transform duration-300 group-hover:scale-110"
            style={{
              backgroundColor: `${accent}36`,
              boxShadow: `0 0 32px ${accent}66, inset 0 1px 0 rgba(255,255,255,0.25)`,
            }}
          >
            <VoiceEffectEmblem effectId={voiceItem.voiceEntryEffectId} accent={accent} />
          </div>
        </div>
        {/* Animated 9-bar Studio Equalizer */}
        <div className="relative z-10 flex items-end gap-1.5 h-6">
          {[42, 78, 100, 56, 92, 68, 86, 48, 72].map((pct, idx) => (
            <span
              key={idx}
              className="w-1.5 rounded-full anim-eq-bar"
              style={{
                height: `${pct}%`,
                backgroundColor: accent,
                animationDelay: `${idx * 0.11}s`,
                boxShadow: `0 0 8px ${accent}80`,
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  /* 6d. Exclusive Shop Badge Stage (Collector Vault Plinth) */
  const badgeItem = bundle.items.find(
    (i) => i.kind === 'Insignia exclusiva' && i.exclusiveBadgeId
  );
  if (bundle.items.length === 1 && badgeItem?.exclusiveBadgeId) {
    const accent = activeSwatch || '#a855f7';
    return (
      <div
        className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient} flex items-center justify-center`}
      >
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: `radial-gradient(circle at 50% 48%, ${accent}48 0%, rgba(8,8,14,0.9) 75%)`,
          }}
        />
        <div className="absolute w-32 h-32 rounded-full border border-white/12 pointer-events-none transition-transform duration-500 group-hover:scale-110" />
        <div className="absolute w-24 h-24 rounded-full border border-purple-200/20 pointer-events-none" />
        <div
          className="absolute w-28 h-28 rounded-full blur-2xl opacity-65 pointer-events-none"
          style={{ backgroundColor: accent }}
        />
        <div className="relative z-10 transition-transform duration-300 group-hover:scale-110">
          <BadgeArtwork badgeId={badgeItem.exclusiveBadgeId} unlocked size="hero" />
        </div>
      </div>
    );
  }

  /* 7. Multi-Item Collector Bundle Diorama (Ambient Effect Card + Nameplate Strip + Floating Hero Medallion) */
  return (
    <div
      className={`relative w-full aspect-[4/3] overflow-hidden bg-gradient-to-br ${theme.gradient}`}
    >
      <div
        className="absolute inset-0 pointer-events-none opacity-95 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(circle at 28% 36%, ${glowColor} 0%, transparent 58%), radial-gradient(circle at 80% 72%, rgba(255,255,255,0.09) 0%, transparent 60%)`,
        }}
      />
      <div className="absolute -left-6 -top-6 w-36 h-36 rounded-full border border-white/[0.07] pointer-events-none" />
      <div className="absolute right-10 -bottom-8 w-28 h-28 rounded-full border border-white/[0.05] pointer-events-none" />

      {/* Right Tilted Profile Card with High-Craft Studio Artwork, Ambient Effect & Frame */}
      <div className="absolute right-2.5 top-2.5 bottom-2.5 w-[59%] rounded-xl border border-white/24 shadow-[0_20px_38px_-6px_rgba(0,0,0,0.95)] transform rotate-2 group-hover:rotate-0 transition-transform duration-300 ease-out bg-[#101118]">
        <div className="w-full h-full rounded-xl overflow-hidden relative">
          <ThematicBundleArtwork variant={bundle.artVariant} />
          <div className="absolute inset-0 bg-gradient-to-t from-black/88 via-black/20 to-black/10" />
          {effectItem?.profileEffectId && (
            <ProfileEffectAnimationOverlay
              effect={effectItem.profileEffectId}
              playKey={bundle.id}
              ambient
            />
          )}
          <div className="absolute top-2.5 left-2.5 w-7 h-7 rounded-full bg-[#12131b] border border-white/40 overflow-hidden shadow-md z-10">
            <CollectorAvatarCore
              variant={bundle.artVariant}
              accentColor={activeSwatch}
              fallbackArtUrl={artUrl}
            />
          </div>
          <div className="absolute bottom-2.5 left-2.5 right-2.5 space-y-1 z-10">
            <p className="text-[9.5px] font-display font-bold text-white/95 truncate drop-shadow">
              {bundle.shortTitle || bundle.title}
            </p>
            <div className="h-1 w-16 rounded-full bg-white/35" />
          </div>
        </div>
        {frameItem?.profileFrameId && (
          <ProfileFrameArtwork frame={frameItem.profileFrameId} accentColor={activeSwatch} />
        )}
      </div>

      {/* Slanted Bottom-Left Nameplate Strip */}
      {nameplateItem ? (
        <div className="absolute left-2 bottom-2.5 w-[65%] h-8.5 rounded-lg bg-[#14151c] border border-white/28 shadow-[0_12px_26px_rgba(0,0,0,0.9)] transform -rotate-3 group-hover:-rotate-1 transition-transform duration-300 flex items-center justify-between px-2 z-10 overflow-hidden anim-shimmer">
          <NameplateStripBackground
            nameplate={nameplateItem.nameplateId || 'none'}
            accentColor={activeSwatch}
          />
          <div className="relative z-10 flex items-center gap-1.5 min-w-0">
            <span className="w-5 h-5 rounded-full bg-black/65 border border-white/45 overflow-hidden shrink-0">
              <CollectorAvatarCore
                variant={bundle.artVariant}
                accentColor={activeSwatch}
                fallbackArtUrl={artUrl}
              />
            </span>
            <span
              className={`text-[9px] font-display font-bold truncate ${
                nameplateItem.nameplateId === 'rama' ? 'text-zinc-900' : 'text-white'
              }`}
            >
              {bundle.shortTitle || bundle.title}
            </span>
          </div>
          <NameplateRowDecor nameplate={nameplateItem.nameplateId || 'none'} />
        </div>
      ) : (
        <div className="absolute left-2.5 bottom-2.5 w-[55%] h-7.5 rounded-lg bg-[#12131a]/95 border border-white/22 shadow-lg transform -rotate-2 group-hover:rotate-0 transition-transform duration-300 flex items-center gap-2 px-2 z-10">
          <span className="w-4.5 h-4.5 rounded-full overflow-hidden border border-white/40 shrink-0">
            <CollectorAvatarCore
              variant={bundle.artVariant}
              accentColor={activeSwatch}
              fallbackArtUrl={artUrl}
            />
          </span>
          <span className="text-[9px] font-display font-semibold text-white/80 truncate">
            {bundle.shortTitle || bundle.title}
          </span>
        </div>
      )}

      {/* Floating Top-Left Hero Collectible Medallion */}
      {firstDeco && (
        <div className="absolute top-3 left-3 z-20 w-[70px] h-[70px] flex items-center justify-center transition-transform duration-300 ease-out group-hover:scale-110">
          <div
            className="absolute inset-0 rounded-full blur-lg opacity-60 pointer-events-none"
            style={{ backgroundColor: activeSwatch || theme.glow }}
          />
          <div className="w-[56px] h-[56px] rounded-full bg-[#111218] border border-white/40 overflow-hidden relative z-10 shadow-[0_14px_28px_rgba(0,0,0,0.95)]">
            <CollectorAvatarCore
              variant={bundle.artVariant}
              accentColor={activeSwatch}
              fallbackArtUrl={artUrl}
            />
          </div>
          <AvatarDecorationRing decoration={firstDeco} accentColor={activeSwatch} />
        </div>
      )}
    </div>
  );
};

const ProfileFrameShowcase: React.FC<{
  frameId: ProfileFrameId;
  bundle: ShopBundle;
  user: UserProfile;
  accentColor?: string;
}> = ({ frameId, bundle, user, accentColor }) => {
  const theme = getBundleTheme(bundle.artVariant);
  const artUrl = getBundleArtUrl(bundle.artVariant);
  return (
    <div className="my-4 mx-auto w-[304px] rounded-2xl border border-white/22 bg-gradient-to-b from-[#151722] to-[#0a0b10] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.92)] relative">
      <div
        className="absolute -inset-3 rounded-3xl blur-2xl opacity-45 pointer-events-none"
        style={{ backgroundColor: accentColor || theme.glow }}
      />
      <div className="h-24 w-full rounded-t-2xl overflow-hidden relative z-10" style={{ backgroundColor: user.bannerColor }}>
        {user.bannerImage ? (
          <img
            src={user.bannerImage}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : artUrl ? (
          <img
            src={artUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover opacity-80"
          />
        ) : (
          <div className={`w-full h-full bg-gradient-to-br ${theme.gradient}`} />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
      </div>

      <div className="px-4 pb-5 -mt-10 relative z-10">
        <div className="inline-block p-1 rounded-full bg-[#0e0f14] shadow-lg relative">
          <UserAvatar
            avatar={user.avatar}
            customAvatarUrl={user.customAvatarUrl}
            decoration={bundle.items.find((i) => i.decorationId)?.decorationId || user.decoration}
            decorationAccent={accentColor}
            size="lg"
            showStatus={false}
          />
          <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#23a55a] border-2 border-[#0e0f14]" />
        </div>
        <p className="font-display font-extrabold text-lg text-white mt-1">
          {user.displayName}
        </p>
        <p className="text-xs text-zinc-400">{user.username}</p>
        <p className="text-[11px] text-[#a5b4fc] font-semibold mt-2.5">
          Marco de perfil exclusivo · Sobresale de la tarjeta
        </p>
      </div>

      <ProfileFrameArtwork frame={frameId} accentColor={accentColor} />
    </div>
  );
};

const ProfileEffectShowcase: React.FC<{
  bundle: ShopBundle;
  user: UserProfile;
  playKey: number;
  showFullBundle?: boolean;
  accentColor?: string;
}> = ({ bundle, user, playKey, showFullBundle = false, accentColor }) => {
  const effectId = bundle.items.find((i) => i.profileEffectId)?.profileEffectId;
  const decoId = bundle.items.find((i) => i.decorationId)?.decorationId || (showFullBundle ? user.decoration : 'none');
  const nameplateId = bundle.items.find((i) => i.nameplateId)?.nameplateId || 'none';
  const frameId = showFullBundle ? bundle.items.find((i) => i.profileFrameId)?.profileFrameId : undefined;
  const theme = getBundleTheme(bundle.artVariant);
  const artUrl = getBundleArtUrl(bundle.artVariant);

  return (
    <div className="my-3 mx-auto w-[304px] rounded-2xl border border-white/22 bg-gradient-to-b from-[#151722] to-[#0a0b10] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.92)] relative">
      <div
        className="absolute -inset-3 rounded-3xl blur-2xl opacity-45 pointer-events-none"
        style={{ backgroundColor: accentColor || theme.glow }}
      />
      <div className="overflow-hidden rounded-2xl relative z-10">
        <div className="h-24 w-full relative overflow-hidden" style={{ backgroundColor: user.bannerColor }}>
          {user.bannerImage ? (
            <img
              src={user.bannerImage}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          ) : artUrl ? (
            <img
              src={artUrl}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-80"
            />
          ) : (
            <div className={`w-full h-full bg-gradient-to-br ${theme.gradient}`} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/65 to-transparent" />
        </div>

        <div className="px-4 pb-5 -mt-10 relative z-10">
          <div className="inline-block p-1 rounded-full bg-[#0e0f14] shadow-lg relative">
            <UserAvatar
              avatar={user.avatar}
              customAvatarUrl={user.customAvatarUrl}
              decoration={decoId}
              decorationAccent={accentColor}
              size="lg"
              showStatus={false}
            />
            <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#23a55a] border-2 border-[#0e0f14]" />
          </div>
          <p className="font-display font-extrabold text-lg text-white mt-1">
            {user.displayName}
          </p>
          <p className="text-xs text-zinc-400">{user.username}</p>

          {nameplateId !== 'none' && (
            <div className="mt-2.5 h-9.5 rounded-xl overflow-hidden border border-white/25 relative flex items-center justify-between px-2.5 bg-[#15161e] shadow-md anim-shimmer">
              <NameplateStripBackground nameplate={nameplateId} accentColor={accentColor} />
              <span
                className={`relative z-10 text-xs font-display font-bold drop-shadow ${
                  nameplateId === 'rama' ? 'text-zinc-900' : 'text-white'
                }`}
              >
                {user.displayName}
              </span>
              <NameplateRowDecor nameplate={nameplateId} />
            </div>
          )}

          <p className="text-[11px] text-zinc-400 mt-3 tabular-nums">
            Miembro desde · {user.memberSince}
          </p>
        </div>

        <ProfileEffectAnimationOverlay effect={effectId} playKey={`ambient-${bundle.id}`} ambient />
        <ProfileEffectAnimationOverlay effect={effectId} playKey={playKey} />
      </div>
      {frameId && <ProfileFrameArtwork frame={frameId} accentColor={accentColor} />}
    </div>
  );
};

const BannerProfilePreview: React.FC<{
  bannerUrl: string;
  bundle: ShopBundle;
  user: UserProfile;
  showFullBundle?: boolean;
  accentColor?: string;
}> = ({ bannerUrl, bundle, user, showFullBundle = false, accentColor }) => {
  const deco = showFullBundle
    ? bundle.items.find((i) => i.decorationId)?.decorationId || user.decoration
    : user.decoration;
  const effectId = showFullBundle
    ? bundle.items.find((i) => i.profileEffectId)?.profileEffectId
    : undefined;
  const frameId = showFullBundle
    ? bundle.items.find((i) => i.profileFrameId)?.profileFrameId
    : undefined;
  const nameplateId = showFullBundle
    ? bundle.items.find((i) => i.nameplateId)?.nameplateId || 'none'
    : 'none';
  const theme = getBundleTheme(bundle.artVariant);

  return (
    <div className="my-3 mx-auto w-[304px] rounded-2xl border border-white/22 bg-gradient-to-b from-[#151722] to-[#0a0b10] shadow-[0_24px_56px_-12px_rgba(0,0,0,0.92)] relative">
      <div
        className="absolute -inset-3 rounded-3xl blur-2xl opacity-45 pointer-events-none"
        style={{ backgroundColor: accentColor || theme.glow }}
      />
      <div className="overflow-hidden rounded-2xl relative z-10">
        <div className="h-28 w-full relative overflow-hidden anim-shimmer">
          <img
            src={bannerUrl}
            alt={bundle.title}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
        </div>
        <div className="px-4 pb-4 -mt-10 relative z-10">
          <div className="inline-block p-1 rounded-full bg-[#0e0f14] shadow-lg relative">
            <UserAvatar
              avatar={user.avatar}
              customAvatarUrl={user.customAvatarUrl}
              decoration={deco}
              decorationAccent={accentColor}
              size="lg"
              showStatus={false}
            />
            <span className="absolute bottom-1 right-1 w-3.5 h-3.5 rounded-full bg-[#23a55a] border-2 border-[#0e0f14]" />
          </div>
          <p className="font-display font-extrabold text-lg text-white mt-1">
            {user.displayName}
          </p>
          <p className="text-xs text-zinc-400">{user.username}</p>
          {nameplateId !== 'none' && (
            <div className="mt-2.5 h-9 rounded-xl overflow-hidden border border-white/25 relative flex items-center justify-between px-2.5 bg-[#15161e] shadow-md anim-shimmer">
              <NameplateStripBackground nameplate={nameplateId} accentColor={accentColor} />
              <span
                className={`relative z-10 text-xs font-display font-bold drop-shadow ${
                  nameplateId === 'rama' ? 'text-zinc-900' : 'text-white'
                }`}
              >
                {user.displayName}
              </span>
              <NameplateRowDecor nameplate={nameplateId} />
            </div>
          )}
          <p className="text-[11px] text-[#a5b4fc] font-semibold mt-2">
            {showFullBundle
              ? 'Vista previa completa del lote equipado'
              : 'Así lucirá este banner en tu perfil'}
          </p>
        </div>
        {effectId && (
          <ProfileEffectAnimationOverlay effect={effectId} playKey={bundle.id} ambient />
        )}
      </div>
      {frameId && <ProfileFrameArtwork frame={frameId} accentColor={accentColor} />}
    </div>
  );
};

/* Clean Luxury Collector Card — Zero Pill Noise, Focused 4:3 Visual Stage + Editorial Footer */
const BundleCard: React.FC<{
  bundle: ShopBundle;
  wishlisted: boolean;
  owned: boolean;
  onSelect: (activeSwatch?: string) => void;
  onToggleWishlist: (e: React.MouseEvent) => void;
}> = ({ bundle, wishlisted, owned, onSelect, onToggleWishlist }) => {
  const [selectedSwatch, setSelectedSwatch] = useState<string | undefined>(
    bundle.colorSwatches?.[0]
  );

  const singleKindLabel =
    bundle.items.length === 1
      ? bundle.items[0]?.kind === 'Decoración de avatar'
        ? 'Decoración'
        : bundle.items[0]?.kind === 'Placa de identificación'
        ? 'Placa'
        : bundle.items[0]?.kind === 'Efecto de perfil'
        ? 'Efecto'
        : bundle.items[0]?.kind === 'Marco de perfil'
        ? 'Marco de perfil'
        : bundle.items[0]?.kind === 'Tema de interfaz'
        ? 'Tema de interfaz'
        : bundle.items[0]?.kind === 'Efecto de entrada de voz'
        ? 'Efecto de voz'
        : bundle.items[0]?.kind === 'Insignia exclusiva'
        ? 'Insignia exclusiva'
        : 'Banner'
      : `${bundle.items.length} piezas · ${getCategoryLabel(bundle.category)}`;

  return (
    <motion.div
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.985 }}
      transition={{ duration: 0.16, ease: 'easeOut' }}
      onClick={() => onSelect(selectedSwatch)}
      className="group rounded-2xl bg-[#0c0d12] border border-white/[0.08] hover:border-white/[0.24] overflow-hidden relative cursor-pointer transition-all shadow-[0_12px_30px_-14px_rgba(0,0,0,0.85)] hover:shadow-[0_18px_38px_-12px_rgba(0,0,0,0.95)] flex flex-col"
    >
      <button
        type="button"
        onClick={onToggleWishlist}
        aria-label="Añadir a lista de deseos"
        className="absolute top-2.5 right-2.5 w-9 h-9 rounded-full bg-black/60 hover:bg-black/85 border border-white/15 backdrop-blur-xs flex items-center justify-center z-20 cursor-pointer transition-transform active:scale-90"
      >
        <Heart
          className={`w-4 h-4 transition-transform ${
            wishlisted ? 'text-red-500 fill-red-500 scale-110' : 'text-white/85'
          }`}
        />
      </button>

      <CollectibleCardStage bundle={bundle} activeSwatch={selectedSwatch} />

      <div className="px-3.5 py-3 flex-1 flex flex-col justify-between gap-2.5 bg-[#0c0d12] border-t border-white/[0.06]">
        <div>
          <p className="text-[11px] font-medium text-zinc-400 truncate">
            {singleKindLabel}
          </p>
          <h3 className="font-display font-bold text-[14px] sm:text-[15px] text-white truncate leading-snug mt-0.5">
            {bundle.shortTitle || bundle.title}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          {owned ? (
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-emerald-400 tabular-nums">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>En propiedad</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-white tabular-nums">
              <OrbsCrystalIcon className="w-3.5 h-3.5 text-[#818cf8] shrink-0" />
              <span>{bundle.priceOrbs.toLocaleString('es-ES')}</span>
            </span>
          )}

          {bundle.colorSwatches && bundle.colorSwatches.length > 0 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 shrink-0"
            >
              {bundle.colorSwatches.slice(0, 4).map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setSelectedSwatch(hex)}
                  aria-label={`Color ${hex}`}
                  style={{ backgroundColor: hex }}
                  className={`w-3.5 h-3.5 rounded-full border cursor-pointer transition-transform ${
                    selectedSwatch === hex
                      ? 'border-white scale-120 shadow'
                      : 'border-black/70 opacity-75 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          ) : (
            <span className="text-[11px] font-medium text-zinc-500 tabular-nums">
              {bundle.priceUsd}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

/* Clickable Collection Banner Card */
const CollectionPromoBanner: React.FC<{
  title: string;
  subtitle?: string;
  metaText?: string;
  imageUrl: string;
  titleClass?: string;
  gradientClass?: string;
  onClick: () => void;
}> = ({
  title,
  subtitle,
  metaText,
  imageUrl,
  titleClass = 'font-display font-black text-2xl text-white',
  gradientClass = 'from-black/90 via-black/50 to-black/15',
  onClick,
}) => (
  <motion.button
    type="button"
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.99 }}
    onClick={onClick}
    className="w-full h-28 sm:h-32 rounded-2xl overflow-hidden relative text-left border border-white/12 hover:border-white/25 px-5 py-4 flex items-center justify-between gap-4 cursor-pointer group shadow-[0_14px_34px_-12px_rgba(0,0,0,0.85)] anim-shimmer transition-colors"
  >
    <img
      src={imageUrl}
      alt={title}
      referrerPolicy="no-referrer"
      className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
    />
    <div className={`absolute inset-0 bg-gradient-to-r ${gradientClass}`} />

    <div className="relative z-10 min-w-0">
      {metaText && (
        <span className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-zinc-300/90 mb-1">
          {metaText}
        </span>
      )}
      <div className={`${titleClass} truncate leading-tight`}>{title}</div>
      {subtitle && (
        <p className="text-xs text-zinc-300 mt-0.5 line-clamp-1">{subtitle}</p>
      )}
    </div>

    <div className="relative z-10 w-10 h-10 rounded-full bg-black/60 group-hover:bg-black/85 border border-white/25 backdrop-blur-xs flex items-center justify-center shrink-0 transition-transform group-hover:translate-x-0.5">
      <ChevronRight className="w-5 h-5 text-white" />
    </div>
  </motion.button>
);

const CATEGORIES = [
  { id: 'all', label: 'Todo' },
  { id: 'personalizacion', label: 'Temas, Voz y Marcos' },
  { id: 'horror', label: 'Night Terrors' },
  { id: 'folklore', label: 'Dark Folklore' },
  { id: 'dbd', label: 'Dead by Daylight' },
  { id: 'bonanza', label: 'Nameplate Bonanza' },
  { id: 'borderlands', label: 'Borderlands 4' },
  { id: 'celestial', label: 'Celestial' },
  { id: 'garden', label: 'Secret Garden' },
  { id: 'rawr', label: 'Rawr xD' },
  { id: 'lofi', label: 'Vibras lofi' },
  { id: 'anime', label: 'Anime y Shonen' },
  { id: 'zzz', label: 'Zenless Zone Zero' },
  { id: 'marvel', label: 'Marvel' },
  { id: 'banners', label: 'Banners' },
];

export const ShopView: React.FC<ShopViewProps> = ({
  user,
  bundles,
  dms,
  wishlistIds,
  ownedBundleIds,
  selectedBundle,
  onSelectBundle,
  onToggleWishlist,
  onBuyBundle,
  onEquipBundle,
  onGiftBundle,
  onBack,
  isOwner = false,
  onOpenOwnerPanel,
}) => {
  const [selectedItemIndex, setSelectedItemIndex] = useState(0);
  const [modalSwatch, setModalSwatch] = useState<string | undefined>(undefined);
  const [filterWishlistOnly, setFilterWishlistOnly] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [activeCollection, setActiveCollection] = useState<ShopCollectionId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showMenuSheet, setShowMenuSheet] = useState(false);
  const [giftSentToast, setGiftSentToast] = useState<string | null>(null);
  const [justBoughtId, setJustBoughtId] = useState<string | null>(null);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [previewKey, setPreviewKey] = useState(1);
  const [fullPreviewMode, setFullPreviewMode] = useState(false);
  const boughtTimerRef = useRef<number | null>(null);
  const giftTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (boughtTimerRef.current !== null) window.clearTimeout(boughtTimerRef.current);
      if (giftTimerRef.current !== null) window.clearTimeout(giftTimerRef.current);
    };
  }, []);

  const openBundleModal = (bundle: ShopBundle, swatch?: string) => {
    setSelectedItemIndex(0);
    setModalSwatch(swatch ?? bundle.colorSwatches?.[0]);
    setFullPreviewMode(false);
    setPreviewKey((k) => k + 1);
    onSelectBundle(bundle);
  };

  const openCollectionPage = (collectionId: ShopCollectionId) => {
    setActiveCollection(collectionId);
    setFilterWishlistOnly(false);
  };

  const visibleBundles = bundles.filter((b) => {
    if (filterWishlistOnly && !wishlistIds.includes(b.id)) return false;
    if (activeCategory !== 'all' && b.category !== activeCategory) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (
        !b.title.toLowerCase().includes(q) &&
        !b.shortTitle.toLowerCase().includes(q) &&
        !getCategoryLabel(b.category).toLowerCase().includes(q) &&
        !b.items.some((i) => i.name.toLowerCase().includes(q))
      ) {
        return false;
      }
    }
    return true;
  });

  // Collection Groups for Structured Storefront
  const darkModeFridayBundles = bundles.filter(
    (b) => b.collectionId === 'dark-mode-friday' || b.id === 'bundle-orejas'
  );
  const nightTerrorsBundles = bundles.filter((b) => b.collectionId === 'night-terrors');
  const darkFolkloreBundles = bundles.filter((b) => b.collectionId === 'dark-folklore');
  const dbdBundles = bundles.filter((b) => b.collectionId === 'dbd');
  const stardustBundles = bundles.filter((b) => b.collectionId === 'stardust');
  const bonanzaBundles = bundles.filter((b) => b.collectionId === 'nameplate-bonanza');
  const borderlandsBundles = bundles.filter((b) => b.collectionId === 'borderlands');
  const celestialBundles = bundles.filter((b) => b.collectionId === 'celestial');
  const gardenBundles = bundles.filter((b) => b.collectionId === 'secret-garden');
  const rawrBundles = bundles.filter((b) => b.collectionId === 'rawr-xd');
  const lofiBundles = bundles.filter((b) => b.category === 'lofi');
  const zzzBundles = bundles.filter((b) => b.category === 'zzz');
  const animeFantasyBundles = bundles.filter(
    (b) =>
      b.category === 'anime' ||
      b.category === 'fantasia' ||
      b.id === 'bundle-grabado' ||
      b.id === 'bundle-vader' ||
      b.id === 'bundle-condenacion'
  );
  const bannerBundles = bundles.filter((b) => b.category === 'banners');
  const personalizacionBundles = bundles.filter((b) => b.category === 'personalizacion');
  const deadpoolBundle = bundles.find((b) => b.id === 'bundle-deadpool');

  const activeCollectionMeta = activeCollection ? COLLECTION_META[activeCollection] : null;
  const collectionItems = activeCollection
    ? activeCollection === 'dark-mode-friday'
      ? darkModeFridayBundles
      : bundles.filter((b) => b.collectionId === activeCollection)
    : [];

  // Group collection items neatly by section inside Collection Sub-Pages
  const colMultiBundles = collectionItems.filter((b) => b.items.length > 1);
  const colDecos = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Decoración de avatar'
  );
  const colPlates = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Placa de identificación'
  );
  const colEffects = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Efecto de perfil'
  );
  const colFrames = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Marco de perfil'
  );
  const colBanners = collectionItems.filter(
    (b) => b.items.length === 1 && b.items[0]?.kind === 'Banner de perfil'
  );

  const activeModalItem = selectedBundle
    ? selectedBundle.items[selectedItemIndex] || selectedBundle.items[0]
    : null;
  const isSelectedOwned = selectedBundle ? ownedBundleIds.includes(selectedBundle.id) : false;
  const isSelectedWishlisted = selectedBundle ? wishlistIds.includes(selectedBundle.id) : false;
  const modalTheme = selectedBundle ? getBundleTheme(selectedBundle.artVariant) : null;
  const modalBannerUrl = selectedBundle
    ? selectedBundle.items.find((i) => i.bannerUrl)?.bannerUrl ||
      getBundleArtUrl(selectedBundle.artVariant)
    : null;

  return (
    <div className="flex-1 flex flex-col h-full bg-[#07070a] text-[var(--dc-text-primary)] relative overflow-hidden">
      {/* Dedicated Collection Sub-Page */}
      {activeCollection && activeCollectionMeta ? (
        <div className="flex-1 flex flex-col h-full relative overflow-hidden">
          <img
            src={activeCollectionMeta.backdropUrl}
            alt=""
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover scale-110 blur-2xl opacity-35 pointer-events-none"
          />
          <div
            className={`absolute inset-0 bg-gradient-to-b ${activeCollectionMeta.accentGradient} pointer-events-none`}
          />

          <header className="relative z-20 h-14 px-3 md:px-6 flex items-center justify-between gap-2 bg-black/50 backdrop-blur-md border-b border-white/10 shrink-0">
            <button
              onClick={() => setActiveCollection(null)}
              aria-label="Volver a tienda"
              className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <h1 className={`${activeCollectionMeta.titleStyleClass} text-base sm:text-xl truncate text-center px-2`}>
              {activeCollectionMeta.title}
            </h1>

            <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/55 border border-white/15 text-white text-xs font-bold tabular-nums shrink-0">
              <OrbsCrystalIcon className="w-3.5 h-3.5 text-indigo-400" />
              <span>{user.orbs.toLocaleString('es-ES')}</span>
            </div>
          </header>

          <div className="relative z-10 flex-1 overflow-y-auto pb-16">
            <div className="max-w-5xl mx-auto px-4 pt-5 space-y-6">
              <p className="text-center text-xs sm:text-sm text-zinc-300 max-w-xl mx-auto">
                {activeCollectionMeta.subtitle}
              </p>

              {[
                { label: 'Lotes y coleccionables', items: colMultiBundles },
                { label: 'Decoraciones de avatar', items: colDecos },
                { label: 'Placas de identificación', items: colPlates },
                { label: 'Efectos de perfil', items: colEffects },
                { label: 'Marcos de perfil', items: colFrames },
                { label: 'Banners de perfil', items: colBanners },
              ]
                .filter((group) => group.items.length > 0)
                .map((group) => (
                  <section key={group.label} className="space-y-3">
                    <div className="flex items-center justify-between px-0.5">
                      <h2 className="font-display font-bold text-xs uppercase tracking-[0.12em] text-zinc-300 tabular-nums">
                        {group.label} ({group.items.length})
                      </h2>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                      {group.items.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>
                ))}
            </div>
          </div>
        </div>
      ) : (
        <>
          {/* Luxury Editorial Header */}
          <header className="h-14 px-3 md:px-6 flex items-center justify-between gap-2 bg-[#0a0a0e]/95 backdrop-blur-md border-b border-white/[0.08] shrink-0">
            <div className="flex items-center gap-2">
              <button
                onClick={onBack}
                aria-label="Cerrar tienda"
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <Store className="w-5 h-5 text-white ml-0.5" />
              <h1 className="font-display font-bold text-[19px] text-white tracking-tight">Tienda</h1>
            </div>

            <div className="flex items-center gap-2">
              {isOwner && onOpenOwnerPanel && (
                <button
                  type="button"
                  onClick={onOpenOwnerPanel}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 hover:brightness-110 text-white text-xs font-black cursor-pointer shadow-lg shrink-0"
                >
                  <Crown className="w-3.5 h-3.5 stroke-[2.5]" />
                  <span>Owner</span>
                </button>
              )}
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#13141b] border border-white/12 text-white text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap">
                <OrbsCrystalIcon className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>{user.orbs.toLocaleString('es-ES')}</span>
              </div>

              <button
                onClick={() => setFilterWishlistOnly((w) => !w)}
                aria-label="Lista de deseos"
                className={`w-10 h-10 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  filterWishlistOnly ? 'dc-btn-danger' : 'hover:bg-white/10 text-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${filterWishlistOnly ? 'fill-white text-white' : ''}`} />
              </button>

              <button
                onClick={() => setShowMenuSheet(true)}
                aria-label="Buscar y explorar categorías"
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white cursor-pointer"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={() => setShowMenuSheet(true)}
                aria-label="Categorías de tienda"
                className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-white cursor-pointer md:hidden"
              >
                <Menu className="w-5 h-5" />
              </button>
            </div>
          </header>

          {/* Horizontal Category Filter Bar */}
          <div className="px-3 md:px-6 py-2.5 border-b border-white/[0.06] bg-[#09090d] shrink-0">
            <div className="max-w-5xl mx-auto flex items-center gap-2 overflow-x-auto no-scrollbar">
              {CATEGORIES.map((cat) => {
                const active = activeCategory === cat.id && !filterWishlistOnly;
                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setActiveCategory(cat.id);
                      setFilterWishlistOnly(false);
                    }}
                    className={`h-9 px-4 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-all ${
                      active
                        ? 'bg-[var(--dc-blurple)] text-white shadow'
                        : 'bg-[#14151c] hover:bg-[#1c1e27] text-zinc-300 border border-white/[0.07]'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Main Storefront Scroll */}
          <div className="flex-1 overflow-y-auto pb-16">
            <div className="max-w-5xl mx-auto">
              {filterWishlistOnly || activeCategory !== 'all' || searchQuery.trim() ? (
                <div className="px-4 pt-5 space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <h2 className="font-display font-bold text-lg text-white tabular-nums">
                      {filterWishlistOnly
                        ? `Tu lista de deseos (${visibleBundles.length})`
                        : `${
                            CATEGORIES.find((c) => c.id === activeCategory)?.label || 'Resultados'
                          } (${visibleBundles.length})`}
                    </h2>
                    {searchQuery && (
                      <button
                        onClick={() => setSearchQuery('')}
                        className="text-xs text-[#7b85ff] font-semibold cursor-pointer"
                      >
                        Limpiar búsqueda
                      </button>
                    )}
                  </div>

                  {visibleBundles.length === 0 ? (
                    <div className="text-center py-16 px-4 rounded-2xl bg-[#0d0e13] border border-white/10">
                      <Heart className="w-10 h-10 text-zinc-500 mx-auto mb-2" />
                      <p className="text-white font-semibold">No se encontraron artículos</p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                      {visibleBundles.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div className="px-4 pt-5 space-y-9">
                  {/* 0. FREE ACTIVITY ORBS + PERSONALIZATION SHOWCASE */}
                  <section className="space-y-4">
                    <div className="rounded-2xl bg-[#13141b] border border-white/10 p-3.5 sm:p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-0.5 min-w-0">
                        <div className="flex items-center gap-2">
                          <OrbsCrystalIcon className="w-4 h-4 text-[#a855f7] shrink-0" />
                          <h2 className="font-display font-bold text-sm text-white">
                            Gana Orbs gratis con tu actividad
                          </h2>
                        </div>
                        <p className="text-xs text-zinc-400 leading-relaxed tabular-nums">
                          Canjéalos desde{' '}
                          {bundles.length > 0
                            ? Math.min(...bundles.map((b) => b.priceOrbs)).toLocaleString('es-ES')
                            : '104'}{' '}
                          Orbs · +15 por chatear · +100 al invitar amigos.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setActiveCategory('personalizacion')}
                        className="px-3.5 py-2 rounded-xl dc-btn-primary text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap"
                      >
                        Personalización
                      </button>
                    </div>

                    {personalizacionBundles.length > 0 && (
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <div>
                            <h2 className="font-display font-bold text-base text-white">
                              Personalización de perfil y aplicación
                            </h2>
                            <p className="text-xs text-zinc-400">
                              Marcos, temas de interfaz, efectos de entrada en voz e insignias exclusivas
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setActiveCategory('personalizacion')}
                            className="text-xs font-semibold text-[#a855f7] hover:underline cursor-pointer shrink-0"
                          >
                            Ver todos ({personalizacionBundles.length})
                          </button>
                        </div>
                        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                          {personalizacionBundles.slice(0, 4).map((b) => (
                            <BundleCard
                              key={b.id}
                              bundle={b}
                              wishlisted={wishlistIds.includes(b.id)}
                              owned={ownedBundleIds.includes(b.id)}
                              onSelect={(swatch) => openBundleModal(b, swatch)}
                              onToggleWishlist={(e) => {
                                e.stopPropagation();
                                onToggleWishlist(b.id);
                              }}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </section>

                  {/* 0.5 DARK MODE FRIDAY SECTION */}
                  {darkModeFridayBundles.length > 0 && (
                    <section className="space-y-3.5">
                      <CollectionPromoBanner
                        title="DARK MODE FRIDAY"
                        subtitle="Rabia Dark Mode, No me sueltes, Zorro noir, No te quito ojo y Nunca más"
                        metaText={`${darkModeFridayBundles.length} artículos · Edición especial`}
                        imageUrl={GENERATED_ASSETS.shopPesadillaArt}
                        titleClass="font-display font-black italic text-2xl tracking-tighter text-white drop-shadow-[0_2px_12px_rgba(255,255,255,0.45)]"
                        gradientClass="from-black/95 via-zinc-950/65 to-transparent"
                        onClick={() => openCollectionPage('dark-mode-friday')}
                      />
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                        {darkModeFridayBundles.map((b) => (
                          <BundleCard
                            key={b.id}
                            bundle={b}
                            wishlisted={wishlistIds.includes(b.id)}
                            owned={ownedBundleIds.includes(b.id)}
                            onSelect={(swatch) => openBundleModal(b, swatch)}
                            onToggleWishlist={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(b.id);
                            }}
                          />
                        ))}
                      </div>
                    </section>
                  )}

                  {/* 1. NIGHT TERRORS SECTION */}
                  <section className="space-y-3.5">
                    <CollectionPromoBanner
                      title="NIGHT TERRORS"
                      subtitle="Lotes, placas, efectos y marcos de perfil abisales"
                      metaText={`${nightTerrorsBundles.length} artículos`}
                      imageUrl={GENERATED_ASSETS.shopObserverEyes}
                      titleClass="font-display font-black italic text-2xl tracking-tighter text-white drop-shadow-[0_2px_10px_rgba(255,255,255,0.4)]"
                      gradientClass="from-black/90 via-black/55 to-transparent"
                      onClick={() => openCollectionPage('night-terrors')}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                      {nightTerrorsBundles.slice(0, 4).map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 2. DARK FOLKLORE SECTION */}
                  <section className="space-y-3.5">
                    <CollectionPromoBanner
                      title="DARK FOLKLORE"
                      subtitle="Hombre polilla, Jackalope, Diablo de Jersey y La Llorona"
                      metaText={`${darkFolkloreBundles.length} artículos · Incluye Marcos`}
                      imageUrl={GENERATED_ASSETS.shopMoonflowersArt}
                      titleClass="font-display font-extrabold text-xl sm:text-2xl tracking-[0.14em] text-emerald-100"
                      gradientClass="from-[#0a140f]/95 via-[#0b1511]/60 to-transparent"
                      onClick={() => openCollectionPage('dark-folklore')}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                      {darkFolkloreBundles.slice(0, 4).map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 3. DEAD BY DAYLIGHT SECTION */}
                  <section className="space-y-3.5">
                    <CollectionPromoBanner
                      title="DEAD BY DAYLIGHT"
                      subtitle="El Ente, Luna oscura, Red de sangre y Calabazas del Vacío"
                      metaText={`Behaviour Interactive · ${dbdBundles.length} artículos`}
                      imageUrl={GENERATED_ASSETS.dbdBanner}
                      titleClass="font-display font-black text-xl sm:text-2xl tracking-tight text-orange-100"
                      gradientClass="from-[#230905]/95 via-[#180a07]/55 to-transparent"
                      onClick={() => openCollectionPage('dbd')}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                      {dbdBundles.slice(0, 4).map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 4. STARDUST SECTION */}
                  <section className="space-y-3.5">
                    <CollectionPromoBanner
                      title="Stardust"
                      subtitle="Aros cósmicos brillantes en oro solar y esmeralda"
                      imageUrl={GENERATED_ASSETS.shopCerberoArt}
                      titleClass="font-display font-black italic text-2xl text-amber-200"
                      gradientClass="from-[#241506]/90 via-[#0e1b13]/60 to-transparent"
                      onClick={() => openCollectionPage('stardust')}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {stardustBundles.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 5. NAMEPLATE BONANZA! */}
                  <section className="space-y-3.5">
                    <CollectionPromoBanner
                      title="NAMEPLATE BONANZA!"
                      subtitle="Conejito fresero, El mismo pato y Marea de lluvia"
                      imageUrl={GENERATED_ASSETS.shopBannerBonanza}
                      titleClass="font-display font-black italic text-xl sm:text-2xl text-white drop-shadow-[0_2px_10px_rgba(217,70,239,0.8)]"
                      gradientClass="from-fuchsia-950/70 via-purple-950/35 to-transparent"
                      onClick={() => openCollectionPage('nameplate-bonanza')}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {bonanzaBundles.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 6. BORDERLANDS 4 */}
                  <section className="space-y-3.5">
                    <CollectionPromoBanner
                      title="BORDERLANDS 4"
                      subtitle="Más allá de la Cámara, Saqueo arcoíris y Claptrap"
                      imageUrl={GENERATED_ASSETS.shopBannerBorderlands}
                      titleClass="font-display font-black italic text-xl sm:text-2xl text-yellow-300"
                      gradientClass="from-[#1e1007]/85 via-[#130f24]/45 to-transparent"
                      onClick={() => openCollectionPage('borderlands')}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {borderlandsBundles.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 7. CELESTIAL */}
                  <section className="space-y-3.5">
                    <CollectionPromoBanner
                      title="Celestial"
                      subtitle="Luna mística, Estrella nocturna y Flores lunares"
                      imageUrl={GENERATED_ASSETS.shopCelestialMoonArt}
                      titleClass="font-display font-black text-2xl text-indigo-100"
                      gradientClass="from-[#12102c]/90 via-[#150e2b]/50 to-transparent"
                      onClick={() => openCollectionPage('celestial')}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {celestialBundles.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 8. SECRET GARDEN */}
                  <section className="space-y-3.5">
                    <CollectionPromoBanner
                      title="Secret Garden"
                      subtitle="Trébol de la suerte, Jardín secreto y Lirio del valle"
                      imageUrl={GENERATED_ASSETS.shopBannerSecretGarden}
                      titleClass="font-display font-extrabold text-2xl text-lime-200"
                      gradientClass="from-[#0a1d15]/85 via-[#0b1814]/45 to-transparent"
                      onClick={() => openCollectionPage('secret-garden')}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {gardenBundles.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 9. RAWR XD */}
                  <section className="space-y-3.5">
                    <CollectionPromoBanner
                      title="Rawr xD"
                      subtitle="Lote Adorable, jeje qué random y Lote Scene"
                      imageUrl={GENERATED_ASSETS.shopBannerRawrXd}
                      titleClass="font-display font-black italic text-2xl text-pink-200 drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
                      gradientClass="from-[#29092c]/80 via-[#150c1d]/45 to-transparent"
                      onClick={() => openCollectionPage('rawr-xd')}
                    />
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {rawrBundles.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 10. MARVEL & ZENLESS ZONE ZERO */}
                  <section className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <h2 className="font-display font-bold text-[18px] text-white">
                        Marvel &amp; Zenless Zone Zero
                      </h2>
                      <button
                        onClick={() => setActiveCategory('zzz')}
                        className="px-3.5 py-1.5 rounded-full dc-btn-secondary text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        Mostrar todos
                      </button>
                    </div>

                    {deadpoolBundle && (
                      <CollectionPromoBanner
                        title="DEADPOOL / WOLVERINE"
                        subtitle={`Marvel · ${deadpoolBundle.items.length} artículos · ◈ ${deadpoolBundle.priceOrbs} Orbs`}
                        imageUrl={GENERATED_ASSETS.deadpoolBanner}
                        titleClass="font-display font-black italic text-xl text-white"
                        gradientClass="from-black/90 via-black/45 to-transparent"
                        onClick={() => openBundleModal(deadpoolBundle)}
                      />
                    )}

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5">
                      {zzzBundles.map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 11. ANIME, FANTASÍA & VIBRAS LOFI */}
                  <section className="space-y-3.5">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="font-display font-bold text-[18px] text-white">
                          Anime, Fantasía &amp; Vibras Lofi
                        </h2>
                        <p className="text-xs text-zinc-400">
                          Satoru Gojo, Sukuna, Cerbero, Orejas de gato y el mismo pato
                        </p>
                      </div>
                      <button
                        onClick={() => setActiveCategory('anime')}
                        className="px-3.5 py-1.5 rounded-full dc-btn-primary text-xs font-semibold cursor-pointer whitespace-nowrap"
                      >
                        Ver anime
                      </button>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
                      {[...animeFantasyBundles, ...lofiBundles].map((b) => (
                        <BundleCard
                          key={b.id}
                          bundle={b}
                          wishlisted={wishlistIds.includes(b.id)}
                          owned={ownedBundleIds.includes(b.id)}
                          onSelect={(swatch) => openBundleModal(b, swatch)}
                          onToggleWishlist={(e) => {
                            e.stopPropagation();
                            onToggleWishlist(b.id);
                          }}
                        />
                      ))}
                    </div>
                  </section>

                  {/* 12. BANNERS DE PERFIL */}
                  {bannerBundles.length > 0 && (
                    <section className="space-y-3.5">
                      <div className="flex items-center justify-between">
                        <h2 className="font-display font-bold text-[18px] text-white flex items-center gap-2">
                          <ImageIcon className="w-5 h-5 text-[#5865F2]" />
                          <span>Banners de perfil</span>
                        </h2>
                      </div>
                      <div className="grid grid-cols-2 gap-3.5">
                        {bannerBundles.map((b) => (
                          <BundleCard
                            key={b.id}
                            bundle={b}
                            wishlisted={wishlistIds.includes(b.id)}
                            owned={ownedBundleIds.includes(b.id)}
                            onSelect={(swatch) => openBundleModal(b, swatch)}
                            onToggleWishlist={(e) => {
                              e.stopPropagation();
                              onToggleWishlist(b.id);
                            }}
                          />
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              )}
            </div>
          </div>
        </>
      )}

      {/* Gift Toast Notification */}
      <AnimatePresence>
        {giftSentToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[70] px-4 py-2.5 rounded-full bg-[#23a55a] text-white text-xs font-bold shadow-2xl border border-white/20 whitespace-nowrap"
          >
            {giftSentToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Category & Search Sheet Modal */}
      {showMenuSheet && (
        <div
          onClick={() => setShowMenuSheet(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#0e0f14] rounded-t-3xl md:rounded-3xl border border-white/10 p-5 space-y-4 shadow-2xl max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-white">Explorar tienda</h3>
              <button
                onClick={() => setShowMenuSheet(false)}
                className="w-9 h-9 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  setActiveCollection(null);
                }}
                placeholder="Buscar decoraciones, placas, efectos, marcos..."
                className="w-full h-11 rounded-xl bg-[#07080a] border border-white/10 pl-10 pr-4 text-sm text-white focus:outline-none focus:border-[#5865F2]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => {
                    setActiveCategory(cat.id);
                    setActiveCollection(null);
                    setFilterWishlistOnly(false);
                    setShowMenuSheet(false);
                  }}
                  className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold text-left cursor-pointer border ${
                    activeCategory === cat.id
                      ? 'bg-[#5865F2]/20 border-[#5865F2] text-white'
                      : 'bg-[#14151b] border-white/10 text-zinc-300'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Bundle Inspection & Live Try-On Modal */}
      <AnimatePresence>
        {selectedBundle && activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => onSelectBundle(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-end md:items-center justify-center"
          >
            <motion.div
              initial={{ y: 48, opacity: 0, scale: 0.97 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 36, opacity: 0, scale: 0.97 }}
              transition={{ type: 'spring', damping: 26, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#0e0f14] rounded-t-3xl md:rounded-3xl border border-white/12 p-5 pb-6 shadow-2xl max-h-[92vh] overflow-y-auto flex flex-col"
            >
              <div className="w-10 h-1 bg-white/25 rounded-full mx-auto mb-3 shrink-0" />

              <div className="flex items-center justify-between gap-2 shrink-0 mb-2">
                <span className="text-xs font-semibold text-zinc-400">
                  {isSelectedOwned ? 'En tu inventario de perfil' : 'Probador en vivo'}
                </span>
                <div className="flex items-center gap-2">
                  {selectedBundle.items.length > 1 && (
                    <button
                      onClick={() => {
                        setFullPreviewMode((v) => !v);
                        setPreviewKey((k) => k + 1);
                      }}
                      title="Probar todo el lote combinado"
                      className={`h-8 px-2.5 rounded-full text-[11px] font-semibold inline-flex items-center gap-1 cursor-pointer whitespace-nowrap ${
                        fullPreviewMode ? 'dc-btn-primary' : 'dc-btn-secondary'
                      }`}
                    >
                      <Layers className="w-3.5 h-3.5" />
                      <span>Conjunto</span>
                    </button>
                  )}
                  <button
                    onClick={() => {
                      if (isSelectedOwned && !fullPreviewMode) {
                        onEquipBundle(selectedBundle);
                      } else {
                        setPreviewKey((k) => k + 1);
                      }
                    }}
                    title="Repetir animación de vista previa"
                    className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                  >
                    {isSelectedOwned ? <Eye className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => onToggleWishlist(selectedBundle.id)}
                    aria-label="Favorito"
                    className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isSelectedWishlisted ? 'text-red-500 fill-red-500' : 'text-white'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <AnimatePresence mode="wait">
                {fullPreviewMode ? (
                  modalBannerUrl && selectedBundle.items.some((i) => i.bannerUrl) ? (
                    <motion.div
                      key={`full-banner-${selectedBundle.id}-${previewKey}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <BannerProfilePreview
                        bannerUrl={modalBannerUrl}
                        bundle={selectedBundle}
                        user={user}
                        showFullBundle
                        accentColor={modalSwatch}
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key={`full-effect-${selectedBundle.id}-${previewKey}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                    >
                      <ProfileEffectShowcase
                        bundle={selectedBundle}
                        user={user}
                        playKey={previewKey}
                        showFullBundle
                        accentColor={modalSwatch}
                      />
                    </motion.div>
                  )
                ) : activeModalItem.kind === 'Marco de perfil' && activeModalItem.profileFrameId ? (
                  <motion.div
                    key={`frame-${selectedBundle.id}-${activeModalItem.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                  >
                    <ProfileFrameShowcase
                      frameId={activeModalItem.profileFrameId}
                      bundle={selectedBundle}
                      user={user}
                      accentColor={modalSwatch}
                    />
                  </motion.div>
                ) : activeModalItem.kind === 'Banner de perfil' && activeModalItem.bannerUrl ? (
                  <motion.div
                    key={`banner-${selectedBundle.id}-${activeModalItem.id}-${previewKey}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                  >
                    <BannerProfilePreview
                      bannerUrl={activeModalItem.bannerUrl}
                      bundle={selectedBundle}
                      user={user}
                      accentColor={modalSwatch}
                    />
                  </motion.div>
                ) : activeModalItem.kind === 'Placa de identificación' ? (
                  <motion.div
                    key={`plate-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    className="my-2 space-y-2"
                  >
                    <p className="text-xs font-semibold text-zinc-400 px-1">
                      Vista previa en lista de miembros
                    </p>
                    <div className="rounded-2xl bg-[#13141a] border border-white/10 overflow-hidden divide-y divide-white/[0.06]">
                      <div className="px-3 py-2 flex items-center gap-3 opacity-55">
                        <UserAvatar avatar="phibi" size="md" showStatus={false} />
                        <span className="text-sm font-semibold text-white">Phibi</span>
                      </div>

                      <div className="px-3 py-2.5 flex items-center justify-between relative overflow-hidden anim-shimmer bg-[#16171f]">
                        <NameplateStripBackground
                          nameplate={activeModalItem.nameplateId || 'miyabi'}
                          accentColor={modalSwatch}
                        />
                        <div className="flex items-center gap-3 z-10">
                          <UserAvatar
                            avatar={user.avatar}
                            customAvatarUrl={user.customAvatarUrl}
                            decoration={selectedBundle.items[0]?.decorationId || 'none'}
                            decorationAccent={modalSwatch}
                            size="md"
                            showStatus={false}
                          />
                          <span
                            className={`font-display font-extrabold text-[15px] drop-shadow ${
                              activeModalItem.nameplateId === 'rama'
                                ? 'text-zinc-900'
                                : 'text-white'
                            }`}
                          >
                            {user.displayName}
                          </span>
                        </div>
                        <NameplateRowDecor
                          nameplate={activeModalItem.nameplateId || 'miyabi'}
                        />
                      </div>

                      <div className="px-3 py-2 flex items-center gap-3 opacity-55">
                        <UserAvatar avatar="locke" size="md" showStatus={false} />
                        <span className="text-sm font-semibold text-white">Locke</span>
                      </div>
                    </div>
                  </motion.div>
                ) : activeModalItem.kind === 'Efecto de perfil' ? (
                  <motion.div
                    key={`effect-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                  >
                    <ProfileEffectShowcase
                      bundle={selectedBundle}
                      user={user}
                      playKey={previewKey}
                      accentColor={modalSwatch}
                    />
                  </motion.div>
                ) : activeModalItem.kind === 'Tema de interfaz' ? (
                  <motion.div
                    key={`theme-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className={`my-2 h-56 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center gap-2.5 p-4 bg-gradient-to-br ${
                      modalTheme?.gradient || 'from-slate-900 to-zinc-950'
                    } border border-white/15`}
                  >
                    <div
                      className="absolute inset-0 pointer-events-none opacity-80"
                      style={{
                        background: `radial-gradient(circle at 50% 45%, ${
                          modalSwatch ? `${modalSwatch}50` : modalTheme?.glow || 'rgba(6,182,212,0.35)'
                        } 0%, transparent 75%)`,
                      }}
                    />
                    <div className="relative z-10 w-full flex justify-center">
                      <UiThemeMiniWindow
                        themeId={activeModalItem.uiThemeId || 'cyber'}
                        accentOverride={modalSwatch}
                        compact={false}
                      />
                    </div>
                    <span className="relative z-10 text-[11px] font-semibold text-white/80">
                      Tema visual completo aplicado a canales, menús y chat
                    </span>
                  </motion.div>
                ) : activeModalItem.kind === 'Efecto de entrada de voz' ? (
                  <motion.div
                    key={`voice-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className={`my-2 h-56 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center gap-3.5 bg-gradient-to-br ${
                      modalTheme?.gradient || 'from-slate-900 to-zinc-950'
                    } border border-white/15`}
                  >
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 42%, ${
                          (modalSwatch || '#a855f7')
                        }45 0%, rgba(7,8,12,0.88) 76%)`,
                      }}
                    />
                    <div className="relative flex items-center justify-center">
                      <span
                        className="absolute w-24 h-24 rounded-full border pointer-events-none anim-ring-aura"
                        style={{ borderColor: `${modalSwatch || '#a855f7'}88` }}
                      />
                      <span
                        className="absolute w-32 h-32 rounded-full border pointer-events-none anim-ring-aura"
                        style={{ borderColor: `${modalSwatch || '#a855f7'}40`, animationDelay: '0.8s' }}
                      />
                      <div
                        className="relative z-10 w-16 h-16 rounded-2xl border border-white/30 flex items-center justify-center shadow-2xl"
                        style={{
                          backgroundColor: `${modalSwatch || '#a855f7'}38`,
                          boxShadow: `0 0 36px ${modalSwatch || '#a855f7'}66`,
                        }}
                      >
                        <VoiceEffectEmblem
                          effectId={activeModalItem.voiceEntryEffectId}
                          accent={modalSwatch || '#a855f7'}
                          sizeClass="w-8 h-8"
                        />
                      </div>
                    </div>
                    <div className="relative z-10 flex items-end gap-1.5 h-6">
                      {[42, 82, 100, 62, 94, 70, 88, 52, 74].map((pct, idx) => (
                        <span
                          key={idx}
                          className="w-1.5 rounded-full anim-eq-bar"
                          style={{
                            height: `${pct}%`,
                            backgroundColor: modalSwatch || '#a855f7',
                            animationDelay: `${idx * 0.11}s`,
                          }}
                        />
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => playVoiceEntryEffect(activeModalItem.voiceEntryEffectId, true)}
                      className="relative z-10 px-4 py-2 rounded-full bg-white/15 hover:bg-white/25 border border-white/25 text-xs font-bold text-white flex items-center gap-2 cursor-pointer shadow-lg"
                    >
                      <Volume2 className="w-4 h-4" />
                      <span>Probar efecto de sonido</span>
                    </button>
                  </motion.div>
                ) : activeModalItem.kind === 'Insignia exclusiva' && activeModalItem.exclusiveBadgeId ? (
                  <motion.div
                    key={`badge-${selectedBundle.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    className={`my-2 h-56 rounded-2xl overflow-hidden relative flex flex-col items-center justify-center gap-3 bg-gradient-to-br ${
                      modalTheme?.gradient || 'from-slate-900 to-zinc-950'
                    } border border-white/15`}
                  >
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 44%, ${
                          (modalSwatch || '#a855f7')
                        }48 0%, rgba(8,8,14,0.92) 76%)`,
                      }}
                    />
                    <div className="relative flex items-center justify-center">
                      <div className="absolute w-32 h-32 rounded-full border border-white/12 pointer-events-none" />
                      <div className="absolute w-24 h-24 rounded-full border border-purple-200/22 pointer-events-none" />
                      <div
                        className="absolute w-28 h-28 rounded-full blur-2xl opacity-65 pointer-events-none"
                        style={{ backgroundColor: modalSwatch || '#a855f7' }}
                      />
                      <div className="relative z-10">
                        <BadgeArtwork badgeId={activeModalItem.exclusiveBadgeId} unlocked size="hero" />
                      </div>
                    </div>
                    <span className="relative z-10 text-xs font-semibold text-purple-200">
                      Se añade y equipa en tu barra de insignias
                    </span>
                  </motion.div>
                ) : (
                  <motion.div
                    key={`deco-${selectedBundle.id}-${activeModalItem.id}-${previewKey}`}
                    initial={{ opacity: 0, scale: 0.92 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.92 }}
                    className={`my-2 h-56 rounded-2xl overflow-hidden relative flex items-center justify-center bg-gradient-to-br ${
                      modalTheme?.gradient || 'from-slate-900 to-zinc-950'
                    } border border-white/15`}
                  >
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        background: `radial-gradient(circle at 50% 48%, ${
                          modalSwatch ? `${modalSwatch}58` : modalTheme?.glow || 'rgba(88,101,242,0.4)'
                        } 0%, rgba(8,9,13,0.9) 76%)`,
                      }}
                    />
                    <div className="absolute w-44 h-44 rounded-full border border-dashed border-white/[0.1] pointer-events-none" />
                    <div className="absolute w-36 h-36 rounded-full border border-white/[0.08] pointer-events-none" />
                    <div
                      className="absolute bottom-5 w-32 h-5 rounded-full blur-md opacity-45 pointer-events-none"
                      style={{ backgroundColor: modalSwatch || modalTheme?.glow || '#5865F2' }}
                    />
                    <div className="relative z-10">
                      <UserAvatar
                        avatar={user.avatar}
                        customAvatarUrl={user.customAvatarUrl}
                        decoration={activeModalItem.decorationId || 'none'}
                        decorationAccent={modalSwatch}
                        size="2xl"
                        showStatus={false}
                      />
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="mt-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display font-bold text-[21px] text-white leading-tight">
                      {selectedBundle.title}
                    </h2>
                    <p className="text-[13px] text-zinc-400 mt-0.5">
                      {fullPreviewMode
                        ? `${selectedBundle.items.length} artículos combinados · ${getCategoryLabel(
                            selectedBundle.category
                          )}`
                        : `${activeModalItem.name} · ${activeModalItem.kind}`}
                    </p>
                  </div>
                  {selectedBundle.colorSwatches && selectedBundle.colorSwatches.length > 0 && (
                    <div className="flex items-center gap-1.5 pt-1">
                      {selectedBundle.colorSwatches.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setModalSwatch(hex)}
                          aria-label={`Color ${hex}`}
                          style={{ backgroundColor: hex }}
                          className={`w-5 h-5 rounded-full border-2 cursor-pointer transition-transform ${
                            modalSwatch === hex
                              ? 'border-white scale-115 shadow-lg'
                              : 'border-black/60 opacity-75 hover:opacity-100'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2.5 mt-3.5 overflow-x-auto no-scrollbar py-0.5">
                  {selectedBundle.items.map((item, idx) => {
                    const selected = !fullPreviewMode && idx === selectedItemIndex;
                    return (
                      <motion.button
                        key={item.id}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.94 }}
                        onClick={() => {
                          setFullPreviewMode(false);
                          setSelectedItemIndex(idx);
                          setPreviewKey((k) => k + 1);
                        }}
                        className={`w-16 h-16 shrink-0 rounded-2xl bg-[#14151b] border flex items-center justify-center relative overflow-hidden cursor-pointer transition-all ${
                          selected
                            ? 'ring-2 ring-[#5865F2] border-transparent shadow-md'
                            : 'border-white/10 opacity-75 hover:opacity-100'
                        }`}
                      >
                        {item.kind === 'Decoración de avatar' && item.decorationId ? (
                          <div className="w-10 h-10 relative flex items-center justify-center">
                            <div className="w-9 h-9 rounded-full overflow-hidden border border-white/25 bg-[#0e0f15]">
                              <CollectorAvatarCore
                                variant={selectedBundle.artVariant}
                                accentColor={modalSwatch}
                                fallbackArtUrl={getBundleArtUrl(selectedBundle.artVariant)}
                              />
                            </div>
                            <AvatarDecorationRing
                              decoration={item.decorationId}
                              accentColor={modalSwatch}
                            />
                          </div>
                        ) : item.kind === 'Marco de perfil' && item.profileFrameId ? (
                          <div className="w-10 h-11 rounded-lg bg-[#22242e] border border-white/25 relative flex items-center justify-center">
                            <ProfileFrameArtwork
                              frame={item.profileFrameId}
                              accentColor={modalSwatch}
                            />
                            <span className="relative z-10 text-[9px] font-bold text-white bg-black/75 px-1 py-0.5 rounded">
                              Marco
                            </span>
                          </div>
                        ) : item.kind === 'Banner de perfil' && item.bannerUrl ? (
                          <div className="w-full h-full relative flex items-center justify-center bg-zinc-900">
                            <img
                              src={item.bannerUrl}
                              alt=""
                              referrerPolicy="no-referrer"
                              className="absolute inset-0 w-full h-full object-cover"
                            />
                            <span className="relative z-10 text-[10px] font-bold text-white bg-black/70 px-1.5 py-0.5 rounded">
                              Banner
                            </span>
                          </div>
                        ) : item.kind === 'Placa de identificación' && item.nameplateId ? (
                          <div className="w-full h-full relative flex items-center justify-center bg-zinc-900">
                            <NameplateStripBackground
                              nameplate={item.nameplateId}
                              accentColor={modalSwatch}
                            />
                            <span className="relative z-10 text-[10px] font-bold text-white bg-black/70 px-1.5 py-0.5 rounded">
                              Placa
                            </span>
                          </div>
                        ) : item.kind === 'Tema de interfaz' ? (
                          <div className="w-full h-full relative flex flex-col items-center justify-center bg-gradient-to-br from-[#0b1628] to-[#060b14] gap-1 p-1.5">
                            <div
                              className="w-9 h-6 rounded border border-white/25 flex overflow-hidden"
                              style={{ backgroundColor: modalTheme?.stageBg || '#08101c' }}
                            >
                              <span
                                className="w-2.5 h-full"
                                style={{ backgroundColor: modalSwatch || '#06b6d4' }}
                              />
                              <span className="flex-1 bg-white/10" />
                            </div>
                            <span className="text-[9px] font-bold text-white/90">Tema</span>
                          </div>
                        ) : item.kind === 'Efecto de entrada de voz' ? (
                          <div className="w-full h-full relative flex flex-col items-center justify-center bg-gradient-to-br from-[#1b1230] to-[#0d0917] gap-1">
                            <VoiceEffectEmblem
                              effectId={item.voiceEntryEffectId}
                              accent={modalSwatch || '#a855f7'}
                              sizeClass="w-5 h-5"
                            />
                            <span className="text-[9px] font-bold text-white/90">Voz</span>
                          </div>
                        ) : item.kind === 'Insignia exclusiva' && item.exclusiveBadgeId ? (
                          <div className="w-full h-full relative flex items-center justify-center bg-[#18122b]">
                            <BadgeArtwork badgeId={item.exclusiveBadgeId} unlocked size="md" />
                          </div>
                        ) : (
                          <div className="w-full h-full relative flex items-center justify-center bg-zinc-900">
                            <div className="absolute inset-0 opacity-90">
                              <ThematicBundleArtwork variant={selectedBundle.artVariant} />
                            </div>
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />
                            <span className="relative z-10 text-[10px] font-bold text-white bg-black/75 border border-white/15 px-1.5 py-0.5 rounded">
                              Efecto
                            </span>
                          </div>
                        )}
                      </motion.button>
                    );
                  })}
                </div>

                <div className="mt-3.5 px-3.5 py-2.5 rounded-xl bg-[#14151b] border border-white/10 flex items-center justify-between">
                  <span className="text-xs font-semibold text-zinc-400">Precio del lote</span>
                  <span className="text-sm font-bold text-white tabular-nums">
                    ◈ {selectedBundle.priceOrbs.toLocaleString('es-ES')} Orbs · {selectedBundle.priceUsd}
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  {isSelectedOwned ? (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onEquipBundle(selectedBundle);
                        onSelectBundle(null);
                      }}
                      className="flex-1 h-12 rounded-full dc-btn-success font-bold text-[15px] flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <Check className="w-4 h-4" />
                      <span>Equipar en tu perfil</span>
                    </motion.button>
                  ) : user.orbs >= selectedBundle.priceOrbs ? (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onBuyBundle(selectedBundle, true);
                        setJustBoughtId(selectedBundle.id);
                        if (boughtTimerRef.current !== null) window.clearTimeout(boughtTimerRef.current);
                        boughtTimerRef.current = window.setTimeout(() => setJustBoughtId(null), 1600);
                      }}
                      className="flex-1 h-12 rounded-full dc-btn-primary font-bold text-[15px] cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      {justBoughtId === selectedBundle.id && (
                        <Sparkles className="w-4 h-4 animate-spin" />
                      )}
                      <span>
                        Comprar lote (◈ {selectedBundle.priceOrbs.toLocaleString('es-ES')})
                      </span>
                    </motion.button>
                  ) : isOwner ? (
                    <motion.button
                      whileTap={{ scale: 0.97 }}
                      onClick={() => {
                        onBuyBundle(selectedBundle, false);
                        setJustBoughtId(selectedBundle.id);
                        if (boughtTimerRef.current !== null) window.clearTimeout(boughtTimerRef.current);
                        boughtTimerRef.current = window.setTimeout(() => setJustBoughtId(null), 1600);
                      }}
                      className="flex-1 h-12 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 hover:brightness-110 text-white font-bold text-[15px] cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap shadow-lg"
                    >
                      <Crown className="w-4 h-4" />
                      <span>Obtener gratis (Owner)</span>
                    </motion.button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="flex-1 h-12 rounded-full bg-[#1b1d24] border border-white/10 text-zinc-400 font-bold text-[13px] cursor-not-allowed flex items-center justify-center gap-2 px-4 whitespace-nowrap"
                    >
                      <Lock className="w-4 h-4 shrink-0 text-amber-400" />
                      <span className="truncate">
                        Faltan ◈ {(selectedBundle.priceOrbs - user.orbs).toLocaleString('es-ES')} Orbs ({selectedBundle.priceUsd})
                      </span>
                    </button>
                  )}

                  <motion.button
                    whileTap={user.orbs >= selectedBundle.priceOrbs ? { scale: 0.94 } : undefined}
                    onClick={() => {
                      if (user.orbs < selectedBundle.priceOrbs) return;
                      setShowGiftModal(true);
                    }}
                    disabled={user.orbs < selectedBundle.priceOrbs}
                    aria-label="Regalar lote"
                    title={
                      user.orbs >= selectedBundle.priceOrbs
                        ? 'Enviar regalo (desbloquea insignia Hacer regalos)'
                        : 'Necesitas suficientes Orbs para regalar este lote'
                    }
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      user.orbs >= selectedBundle.priceOrbs
                        ? 'dc-btn-primary cursor-pointer'
                        : 'bg-[#1b1d24] border border-white/10 text-zinc-500 cursor-not-allowed'
                    }`}
                  >
                    <Gift className="w-5 h-5" />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gift Recipient Modal */}
      <AnimatePresence>
        {showGiftModal && selectedBundle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGiftModal(false)}
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[#0e0f14] rounded-t-3xl md:rounded-3xl border border-white/10 p-5 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-[#5865F2]" />
                  <h3 className="font-display font-bold text-base text-white">Enviar regalo</h3>
                </div>
                <button
                  onClick={() => setShowGiftModal(false)}
                  className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-zinc-400">
                Elige a un amigo para regalarle <strong className="text-white">{selectedBundle.title}</strong> (◈{' '}
                {selectedBundle.priceOrbs} Orbs). ¡Desbloquearás o subirás la insignia{' '}
                <strong className="text-white">Hacer regalos</strong>!
              </p>

              <div className="space-y-1.5 max-h-60 overflow-y-auto">
                {(() => {
                  const giftableFriends = dms.filter((d) => !d.isGroup && !d.isBot);
                  if (giftableFriends.length === 0) {
                    return (
                      <div className="p-4 rounded-2xl bg-[#14151b] border border-white/10 text-center text-xs text-zinc-400">
                        No hay amigos disponibles en tus mensajes directos para enviar este regalo.
                      </div>
                    );
                  }
                  return giftableFriends.map((friend) => (
                    <button
                      key={friend.id}
                      onClick={() => {
                        onGiftBundle(selectedBundle, friend.id, friend.name);
                        setShowGiftModal(false);
                        setGiftSentToast(`¡Regalo enviado a ${friend.name}! 🎁`);
                        if (giftTimerRef.current !== null) window.clearTimeout(giftTimerRef.current);
                        giftTimerRef.current = window.setTimeout(() => setGiftSentToast(null), 2800);
                      }}
                      className="w-full p-2.5 rounded-2xl bg-[#14151b] hover:bg-[#1c1e26] border border-white/10 flex items-center justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <UserAvatar
                          avatar={friend.avatar}
                          status={friend.status}
                          size="sm"
                          borderColor="#14151b"
                        />
                        <span className="text-sm font-bold text-white truncate">
                          {friend.name}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full dc-btn-primary text-xs font-bold shrink-0">
                        Regalar
                      </span>
                    </button>
                  ));
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
