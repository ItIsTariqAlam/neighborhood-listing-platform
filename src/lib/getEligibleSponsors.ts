export const sponsorQuery = `
SELECT
  sponsor_id,
  sponsor_name,
  placement,
  zip_code,
  priority
FROM sponsors
WHERE approved = true
  AND active = true;
`;
