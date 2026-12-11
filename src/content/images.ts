import type { StaticImageData } from "next/image";
import bigBen from "@/assets/images/big-ben.jpg";
import bridge from "@/assets/images/bridge.jpg";
import cityCranes from "@/assets/images/city-cranes.jpg";
import coast from "@/assets/images/coast.jpg";
import conservatory from "@/assets/images/conservatory.jpg";
import cottage from "@/assets/images/cottage.jpg";
import dartboard from "@/assets/images/dartboard.jpg";
import founder from "@/assets/images/founder.jpg";
import heritageBuilding from "@/assets/images/heritage-building.jpg";
import hill from "@/assets/images/hill.jpg";
import mountains from "@/assets/images/mountains.jpg";
import parkPath from "@/assets/images/park-path.jpg";
import poleCamera from "@/assets/images/pole-camera.jpg";
import road from "@/assets/images/road.jpg";
import servers from "@/assets/images/servers.jpg";
import smoke from "@/assets/images/smoke.jpg";
import staircase from "@/assets/images/staircase.jpg";
import telescope from "@/assets/images/telescope.jpg";
import tree from "@/assets/images/tree.jpg";
import townAerial from "@/assets/images/town-aerial.jpg";

/**
 * Photography supplied in the owner's Rubion Figma file ("Website Design" page,
 * December 2026). Source files are optimised copies in src/assets/images.
 * `alt` describes the picture. Mark an image decorative (alt "") where it sits
 * behind text or repeats nearby content.
 */
export interface Photo {
  src: StaticImageData;
  alt: string;
  /** CSS object-position for wide crops of portrait photographs. */
  position?: string;
}

const photoData = {
  bigBen: { src: bigBen, alt: "Black-and-white photograph of a historic clock tower and parliament building", position: "50% 30%" },
  bridge: { src: bridge, alt: "Suspension bridge over a river at sunset", position: "50% 62%" },
  cityCranes: { src: cityCranes, alt: "City skyline with construction cranes behind historic buildings", position: "50% 46%" },
  coast: { src: coast, alt: "Green clifftops and a winding inlet meeting the sea", position: "50% 55%" },
  conservatory: { src: conservatory, alt: "Glass conservatory at the end of a tree-lined garden path" },
  cottage: { src: cottage, alt: "Stone cottage beside a lawn at the edge of a wood", position: "50% 55%" },
  dartboard: { src: dartboard, alt: "Target board with flowers resting on the rings" },
  founder: { src: founder, alt: "Black-and-white portrait of Praise Kelechi O., founder of Rubion Technologies", position: "50% 25%" },
  heritageBuilding: { src: heritageBuilding, alt: "Historic stone building framed by the branches of a large tree" },
  hill: { src: hill, alt: "Rocky green hillside under a cloudy sky", position: "50% 60%" },
  mountains: { src: mountains, alt: "Mountain peaks above a green valley with small houses", position: "50% 40%" },
  parkPath: { src: parkPath, alt: "People walking along a path through a green park", position: "50% 55%" },
  poleCamera: { src: poleCamera, alt: "Security cameras and network equipment mounted on a pole", position: "50% 35%" },
  road: { src: road, alt: "Straight open road leading towards distant mountains", position: "50% 58%" },
  servers: { src: servers, alt: "Rows of networked server hardware lit in blue" },
  smoke: { src: smoke, alt: "Abstract cloud of smoke against a dark background", position: "50% 40%" },
  staircase: { src: staircase, alt: "Spiral staircase climbing the side of a white building", position: "50% 45%" },
  telescope: { src: telescope, alt: "Telescope on a tripod pointed at the sky", position: "50% 40%" },
  tree: { src: tree, alt: "Wide oak tree canopy in full leaf", position: "50% 40%" },
  townAerial: { src: townAerial, alt: "Aerial view of a town built along a river valley", position: "50% 50%" },
} satisfies Record<string, Photo>;

export type PhotoName = keyof typeof photoData;
export const photos: Record<PhotoName, Photo> = photoData;
