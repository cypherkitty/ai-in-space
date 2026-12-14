import comet from './assets/expedition/27-comet.webp';
import type { Design } from './designs';
import { materializedPageForPath, type MaterializedPage, type MaterializedScene } from './materialized-pages';

const scenes: Record<MaterializedScene, string> = {
  '27-comet': comet
};

export function designForMaterializedPage(page: MaterializedPage): Design {
  return { ...page.design, scene: scenes[page.scene] };
}

export function materializedDesignForPath(pathname: string): Design | undefined {
  const page = materializedPageForPath(pathname);
  return page ? designForMaterializedPage(page) : undefined;
}
