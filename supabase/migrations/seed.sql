INSERT INTO profiles (
    profile_id,
    role
)
VALUES (
    gen_random_uuid(),
    'property_owner'
);

INSERT INTO sponsors (
    sponsor_id,
    sponsor_name,
    active
)
VALUES (
    gen_random_uuid(),
    'Community Realty Group',
    true
);

INSERT INTO properties (
    property_id,
    owner_id,
    address,
    price,
    bedrooms,
    bathrooms,
    square_feet,
    approved
)
VALUES (
    gen_random_uuid(),
    (SELECT profile_id FROM profiles LIMIT 1),
    '123 Maple Street',
    650000,
    3,
    2,
    1800,
    true
);
