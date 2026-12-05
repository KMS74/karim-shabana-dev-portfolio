import { PROFILE } from "@/data/profile";
import { createSocialPreviewImage, OG_SIZE } from "@/lib/og-card";

export const alt = `${PROFILE.name} — Resume / CV`;
export const size = OG_SIZE;
export const contentType = "image/png";

export default function ResumeOpenGraphImage() {
  return createSocialPreviewImage({
    eyebrow: "ATS Resume / Curriculum Vitae",
    headline: `${PROFILE.name} — CV`,
    subheadline: `Frontend & Full-Stack Engineer · ${PROFILE.noticePeriod} · Open to Remote & Relocation (Europe, KSA, UAE).`,
    badgeText: PROFILE.noticePeriod,
    footerLeft: "IT-RANKS Technology · Passboard · ITI Diploma · B.Sc. Computer Science",
  });
}
