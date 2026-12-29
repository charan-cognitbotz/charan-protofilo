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
  PROJECTS_REVEAL: 'PROJECTS_REVEAL',
  BUSINESS_REVEAL: 'BUSINESS_REVEAL',
  AWARDS_REVEAL: 'AWARDS_REVEAL',
  CONTACT_REVEAL: 'CONTACT_REVEAL',
  MEET_ABOUT_REVEAL: 'MEET_ABOUT_REVEAL',
  LETS_TALK_REVEAL: 'LETS_TALK_REVEAL',
  PORTFOLIO_COMPLETE: 'PORTFOLIO_COMPLETE',
};

export function getSceneStage(sceneProgress) {
  if (sceneProgress < 0.02) return SCENE_STAGES.EARTH_HERO;
  if (sceneProgress < 0.12) return SCENE_STAGES.HERO_DISSOLVE;
  if (sceneProgress < 0.19) return SCENE_STAGES.CONSTELLATION_FORMATION;
  if (sceneProgress < 0.25) return SCENE_STAGES.WHY_ME;
  if (sceneProgress < 0.32) return SCENE_STAGES.AI_INTRODUCTION;
  if (sceneProgress < 0.38) return SCENE_STAGES.CITY_REVEAL;
  if (sceneProgress < 0.48) return SCENE_STAGES.CITY_CAMERA_TRAVEL;
  if (sceneProgress < 0.54) return SCENE_STAGES.TARGET_WINDOW_APPROACH;
  if (sceneProgress < 0.62) return SCENE_STAGES.COME_IN_REVEAL;
  if (sceneProgress < 0.7) return SCENE_STAGES.WORKSPACE_CAMERA_TRAVEL;
  if (sceneProgress < 0.78) return SCENE_STAGES.LOOT_REVEAL;
  if (sceneProgress < 0.86) return SCENE_STAGES.PROJECTS_REVEAL;
  if (sceneProgress < 0.89) return SCENE_STAGES.BUSINESS_REVEAL;
  if (sceneProgress < 0.92) return SCENE_STAGES.AWARDS_REVEAL;
  if (sceneProgress < 0.94) return SCENE_STAGES.CONTACT_REVEAL;
  if (sceneProgress < 0.965) return SCENE_STAGES.MEET_ABOUT_REVEAL;
  if (sceneProgress < 0.99) return SCENE_STAGES.LETS_TALK_REVEAL;
  return SCENE_STAGES.PORTFOLIO_COMPLETE;
}

// Maps normalized global sceneProgress (0..1) to Phase 3 dissolveProgress (0..1)
export function getDissolveProgress(sceneProgress) {
  return Math.min(1, Math.max(0, sceneProgress / 0.12));
}
