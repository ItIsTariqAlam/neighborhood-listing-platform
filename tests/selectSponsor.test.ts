import {
  selectSponsor,
} from "../src/lib/selectSponsor";

const baseSponsor = {
  sponsor_id: "1",
  sponsor_name: "Community Realty",
  approved: true,
  active: true,
  placement: "sidebar",
  zip_code: "91801",
  priority: 1,
};

test("exact zip match", () => {
  const result = selectSponsor(
    {
      placement: "sidebar",
      zip_code: "91801",
    },
    [baseSponsor]
  );

  expect(result?.sponsor_id).toBe("1");
});

test("inactive sponsor", () => {
  const result = selectSponsor(
    {
      placement: "sidebar",
      zip_code: "91801",
    },
    [
      {
        ...baseSponsor,
        active: false,
      },
    ]
  );

  expect(result).toBeNull();
});

test("no match", () => {
  const result = selectSponsor(
    {
      placement: "header",
      zip_code: "90001",
    },
    [baseSponsor]
  );

  expect(result).toBeNull();
});

test("tie resolved by priority", () => {
  const sponsorA = {
    ...baseSponsor,
    sponsor_id: "A",
    priority: 2,
  };

  const sponsorB = {
    ...baseSponsor,
    sponsor_id: "B",
    priority: 1,
  };

  const result = selectSponsor(
    {
      placement: "sidebar",
      zip_code: "91801",
    },
    [sponsorA, sponsorB]
  );

  expect(result?.sponsor_id).toBe("A");
});

test("expired campaign is rejected", () => {
  const expiredSponsor = {
    ...baseSponsor,
    active: false,
  };

  const result = selectSponsor(
    {
      placement: "sidebar",
      zip_code: "91801",
    },
    [expiredSponsor]
  );

  expect(result).toBeNull();
});

test("nearby match fallback", () => {
  const nearbySponsor = {
    ...baseSponsor,
    zip_code: "91802",
  };

  const result = selectSponsor(
    {
      placement: "sidebar",
      zip_code: "91801",
    },
    [nearbySponsor]
  );

  expect(result).toBeNull();
});