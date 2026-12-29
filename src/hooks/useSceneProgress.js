export const SCENE_STAGES = {
  INTRO: 'INTRO',
  EARTH_HERO: 'EARTH_HERO',
  HERO_DISSOLVE: 'HERO_DISSOLVE',
  CONSTELLATION_FORMATION: 'CONSTELLATION_FORMATION',
  WHY_ME: 'WHY_ME',
  AI_INTRODUCTION: 'AI_INTRODUCTION',
  CITY_REVEAL: 'CITY_REVEAL',
  CITY_CAMERA_TRAVEL: 'CITY_CAMERA_TRAVEL',
  TARGET_WINDOW_APPROACH: 'TARGET_WINDOW_APPROACH',
  COME_IN_REVEAL: 'COME_IN_REVEAL',
  WORKSPACE_CAMERA_TRAVEL: 'WORKSPACE_CAMERA_TRAVEL',
  LOOT_REVEAL: 'LOOT_REVEAL',
  LOOT_INSPECTION_READY: 'LOOT_INSPECTION_READY',
  PROJECTS_TRANSITION_READY: 'PROJECTS_TRANSITION_READY',
};

export function getSceneStage(sceneProgress) {
  if (sceneProgress < 0.02) return SCENE_STAGES.EARTH_HERO;
  if (sceneProgress < 0.15) return SCENE_STAGES.HERO_DISSOLVE;
  if (sceneProgress < 0.23) return SCENE_STAGES.CONSTELLATION_FORMATION;
  if (sceneProgress < 0.3) return SCENE_STAGES.WHY_ME;
  if (sceneProgress < 0.38) return SCENE_STAGES.AI_INTRODUCTION;
  if (sceneProgress < 0.44) return SCENE_STAGES.CITY_REVEAL;
  if (sceneProgress < 0.56) return SCENE_STAGES.CITY_CAMERA_TRAVEL;
  if (sceneProgress < 0.62) return SCENE_STAGES.TARGET_WINDOW_APPROACH;
  if (sceneProgress < 0.7) return SCENE_STAGES.COME_IN_REVEAL;
  if (sceneProgress < 0.8) return SCENE_STAGES.WORKSPACE_CAMERA_TRAVEL;
  if (sceneProgress < 0.86) return SCENE_STAGES.LOOT_REVEAL;
  if (sceneProgress < 0.96) return SCENE_STAGES.LOOT_INSPECTION_READY;
  return SCENE_STAGES.PROJECTS_TRANSITION_READY;
}

// Maps normalized global sceneProgress (0..1) to Phase 3 dissolveProgress (0..1)
export function getDissolveProgress(sceneProgress) {
  return Math.min(1, Math.max(0, sceneProgress / 0.15));
}
