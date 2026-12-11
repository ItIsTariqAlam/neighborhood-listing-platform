export function SponsorBanner({
  sponsor,
}: {
  sponsor: {
    sponsor_name: string;
  } | null;
}) {
  if (!sponsor) {
    return (
      <div>
        Local community partners make this service possible.
      </div>
    );
  }

  return (
    <div>
      Sponsored • {sponsor.sponsor_name}
    </div>
  );
}