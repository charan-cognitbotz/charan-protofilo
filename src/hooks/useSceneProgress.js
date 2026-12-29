export const SCENE_STAGES = {
  INTRO: 'INTRO',
  EARTH_HERO: 'EARTH_HERO',
  HERO_DISSOLVE: 'HERO_DISSOLVE',
  CONSTELLATION_FORMATION: 'CONSTELLATION_FORMATION',
  WHY_ME: 'WHY_ME',
  AI_INTRODUCTION: 'AI_INTRODUCTION',
  CITY_TRANSITION_READY: 'CITY_TRANSITION_READY',
};

export function getSceneStage(sceneProgress) {
  if (sceneProgress < 0.02) return SCENE_STAGES.EARTH_HERO;
  if (sceneProgress < 0.35) return SCENE_STAGES.HERO_DISSOLVE;
  if (sceneProgress < 0.5) return SCENE_STAGES.CONSTELLATION_FORMATION;
  if (sceneProgress < 0.72) return SCENE_STAGES.WHY_ME;
  if (sceneProgress < 0.92) return SCENE_STAGES.AI_INTRODUCTION;
  return SCENE_STAGES.CITY_TRANSITION_READY;
}

// Maps normalized global sceneProgress (0..1) to Phase 3 dissolveProgress (0..1)
export function getDissolveProgress(sceneProgress) {
  return Math.min(1, Math.max(0, sceneProgress / 0.35));
}
