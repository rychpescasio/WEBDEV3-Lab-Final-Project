const SAMPLE = {
  "note": "Demo accounts (fictional): staff admin@example.com / secret1, resident juan@example.com / pass123.",
  "settings": {
    "name": "Barangay Sampaguita",
    "city": "Sample City",
    "signer": "Hon. Sample Captain",
    "signerTitle": "Punong Barangay"
  },
  "accounts": [
    {
      "ref": "ACC-0001",
      "name": "Sample Administrator",
      "birth": "1980-01-01",
      "sex": "Male",
      "purok": "Purok 1",
      "address": "Sample Street",
      "email": "admin@example.com",
      "password": "secret1",
      "role": "staff",
      "status": "Verified",
      "date": "2026-12-01"
    },
    {
      "ref": "ACC-0002",
      "name": "Juan Halimbawa",
      "birth": "1995-05-05",
      "sex": "Male",
      "purok": "Purok 1",
      "address": "Sample Lane",
      "email": "juan@example.com",
      "password": "pass123",
      "role": "resident",
      "status": "Verified",
      "date": "2026-12-02"
    },
    {
      "ref": "ACC-0003",
      "name": "Maria Sampol",
      "birth": "1998-08-08",
      "sex": "Female",
      "purok": "Purok 2",
      "address": "Sample Road",
      "email": "maria@example.com",
      "password": "pass123",
      "role": "resident",
      "status": "Pending verification",
      "date": "2026-12-12"
    },
    {
      "ref": "ACC-0004",
      "name": "Pedro Tanaw",
      "birth": "1988-03-03",
      "sex": "Male",
      "purok": "Purok 3",
      "address": "Sample Avenue",
      "email": "pedro@example.com",
      "password": "pass123",
      "role": "resident",
      "status": "Verified",
      "date": "2026-12-03"
    }
  ],
  "residents": [
    {
      "id": "RES-0001",
      "name": "Juan Halimbawa",
      "birth": "1995-05-05",
      "sex": "Male",
      "purok": "Purok 1",
      "hh": "HH-001",
      "address": "Sample Street, Purok 1",
      "voter": "Yes",
      "accountRef": "ACC-0002"
    },
    {
      "id": "RES-0002",
      "name": "Liwayway Bituin",
      "birth": "1990-04-12",
      "sex": "Female",
      "purok": "Purok 1",
      "hh": "HH-001",
      "address": "Sample Street, Purok 1",
      "voter": "Yes"
    },
    {
      "id": "RES-0003",
      "name": "Ernesto Alon",
      "birth": "1952-01-18",
      "sex": "Male",
      "purok": "Purok 2",
      "hh": "HH-002",
      "address": "Sample Street, Purok 2",
      "voter": "Yes"
    },
    {
      "id": "RES-0004",
      "name": "Pedro Tanaw",
      "birth": "1988-03-03",
      "sex": "Male",
      "purok": "Purok 3",
      "hh": "HH-003",
      "address": "Sample Street, Purok 3",
      "voter": "Yes",
      "accountRef": "ACC-0004"
    },
    {
      "id": "RES-0005",
      "name": "Dalisay Tanaw",
      "birth": "2013-11-22",
      "sex": "Female",
      "purok": "Purok 3",
      "hh": "HH-003",
      "address": "Sample Street, Purok 3",
      "voter": "No"
    },
    {
      "id": "RES-0006",
      "name": "Ramil Silangan",
      "birth": "1971-03-09",
      "sex": "Male",
      "purok": "Purok 2",
      "hh": "HH-004",
      "address": "Sample Street, Purok 2",
      "voter": "Yes"
    }
  ],
  "requests": [
    {
      "ref": "REQ-0001",
      "name": "Juan Halimbawa",
      "type": "Barangay Clearance",
      "purpose": "Employment",
      "contact": "0900-000-0000",
      "rel": "Pick up at barangay hall",
      "date": "2026-12-05",
      "status": "Ready for pickup",
      "accountRef": "ACC-0002",
      "issued": "2026-12-07",
      "control": "BRGY-2026-0001"
    },
    {
      "ref": "REQ-0002",
      "name": "Juan Halimbawa",
      "type": "Certificate of Residency",
      "purpose": "School enrollment",
      "contact": "0900-000-0000",
      "rel": "Send by email",
      "date": "2026-12-10",
      "status": "Under review",
      "accountRef": "ACC-0002"
    },
    {
      "ref": "REQ-0003",
      "name": "Pedro Tanaw",
      "type": "Certificate of Indigency",
      "purpose": "Medical assistance",
      "contact": "0900-000-0001",
      "rel": "Pick up at barangay hall",
      "date": "2026-12-11",
      "status": "Submitted",
      "accountRef": "ACC-0004"
    }
  ],
  "blotter": [
    {
      "no": "BL-0001",
      "date": "2026-11-28",
      "comp": "Juan Halimbawa",
      "resp": "Ramil Silangan",
      "incident": "Noise complaint (late-night videoke)",
      "status": "Mediation"
    },
    {
      "no": "BL-0002",
      "date": "2026-12-03",
      "comp": "Pedro Tanaw",
      "resp": "Unknown",
      "incident": "Lost bicycle report",
      "status": "Open"
    },
    {
      "no": "BL-0003",
      "date": "2026-10-15",
      "comp": "Ernesto Alon",
      "resp": "Liwayway Bituin",
      "incident": "Boundary fence disagreement",
      "status": "Settled"
    }
  ],
  "permits": [
    {
      "no": "BP-0001",
      "owner": "Dalisay Tanaw",
      "biz": "Sample Sari-Sari Store",
      "type": "Retail",
      "date": "2026-01-10",
      "status": "Approved"
    },
    {
      "no": "BP-0002",
      "owner": "Ramil Silangan",
      "biz": "Silangan Repair Shop",
      "type": "Services",
      "date": "2026-12-05",
      "status": "Pending"
    },
    {
      "no": "BP-0003",
      "owner": "Mang Sample",
      "biz": "Sample Carinderia",
      "type": "Food",
      "date": "2025-12-01",
      "status": "Expired"
    }
  ],
  "announcements": [
    {
      "id": "ANN-0001",
      "title": "Free anti-rabies vaccination",
      "cat": "Health",
      "date": "2026-12-09",
      "body": "Bring your pets to the barangay hall, 8 AM to 12 NN."
    },
    {
      "id": "ANN-0002",
      "title": "Garbage collection schedule",
      "cat": "Notice",
      "date": "2026-12-10",
      "body": "Biodegradable on Mon/Thu. Non-biodegradable on Tue/Fri."
    },
    {
      "id": "ANN-0003",
      "title": "Christmas lighting contest",
      "cat": "Event",
      "date": "2026-12-11",
      "body": "Puroks may register at the secretary’s office."
    }
  ],
  "officials": [
    {
      "id": "OFF-0001",
      "name": "Hon. Sample Captain",
      "role": "Punong Barangay"
    },
    {
      "id": "OFF-0002",
      "name": "Hon. Kagawad Isa",
      "role": "Kagawad · Peace and Order"
    },
    {
      "id": "OFF-0003",
      "name": "Hon. Kagawad Dalawa",
      "role": "Kagawad · Health"
    },
    {
      "id": "OFF-0004",
      "name": "Barangay Secretary Sample",
      "role": "Secretary"
    }
  ]
};
