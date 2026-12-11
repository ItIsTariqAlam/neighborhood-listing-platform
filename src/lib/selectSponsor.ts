export interface Sponsor {
  sponsor_id: string;
  sponsor_name: string;
  approved: boolean;
  active: boolean;
  placement: string;
  zip_code: string;
  priority: number;
}

export interface SponsorContext {
  placement: string;
  zip_code: string;
}

export function selectSponsor(
  context: SponsorContext,
  candidates: Sponsor[]
): Sponsor | null {
  const eligible = candidates.filter(
    (sponsor) =>
      sponsor.approved &&
      sponsor.active &&
      sponsor.placement === context.placement &&
      sponsor.zip_code === context.zip_code
  );

  if (eligible.length === 0) {
    return null;
  }

  eligible.sort(
    (a, b) => b.priority - a.priority
  );

  return eligible[0];
}