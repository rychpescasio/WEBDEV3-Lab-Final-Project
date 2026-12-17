const CONFIG = {
  "home": "login",
  "brand": {
    "name": "Your Barangay",
    "city": "",
    "signer": "",
    "signerTitle": "Punong Barangay"
  },
  "steps": [
    "Submitted",
    "Under review",
    "Approved",
    "Ready for pickup"
  ],
  "lists": {
    "purok": [
      "Purok 1",
      "Purok 2",
      "Purok 3"
    ],
    "sex": [
      "Female",
      "Male"
    ],
    "cert": [
      "Barangay Clearance",
      "Certificate of Residency",
      "Certificate of Indigency",
      "Certificate of Good Moral Character"
    ],
    "release": [
      "Pick up at barangay hall",
      "Send by email"
    ],
    "bstatus": [
      "Open",
      "Mediation",
      "Settled"
    ],
    "ptype": [
      "Retail",
      "Food",
      "Services",
      "Other"
    ],
    "acat": [
      "Notice",
      "Event",
      "Health",
      "Emergency"
    ],
    "yesno": [
      "No",
      "Yes"
    ],
    "pstatus": [
      "Pending",
      "Approved",
      "Expired"
    ]
  },
  "tone": {
    "ok": [
      "Approved",
      "Ready for pickup",
      "Settled",
      "Verified",
      "Verified"
    ],
    "warn": [
      "Submitted",
      "Under review",
      "Mediation",
      "Pending",
      "Pending verification",
      "Pending verification"
    ],
    "bad": [
      "Rejected",
      "Open",
      "Expired",
      "Emergency"
    ]
  },
  "messages": {
    "advance": "Status updated: {status}.",
    "set": "Status set to {status}.",
    "verified": "Account verified and resident record created.",
    "deleted": "Record deleted.",
    "deleteAsk": "Delete this record? This cannot be undone.",
    "resetAsk": "Erase all saved data (accounts, residents, requests and everything else) and sign out?",
    "reset": "All data erased.",
    "badLogin": "Wrong email or password.",
    "pending": "Your account is waiting for staff verification.",
    "rejected": "Your account was rejected. Please visit the barangay hall.",
    "delete": "Delete",
    "cancel": "Cancel",
    "erase": "Erase everything",
    "sampleAsk": "Replace everything with the fictional sample data?",
    "sampleYes": "Load sample data"
  },
  "collections": {
    "residents": "id",
    "requests": "ref",
    "blotter": "no",
    "permits": "no",
    "announcements": "id",
    "officials": "id",
    "accounts": "ref"
  },
  "nav": [
    {
      "group": "Resident services",
      "role": "resident",
      "pages": [
        "request",
        "myrequests",
        "announcements"
      ]
    },
    {
      "group": "Barangay staff",
      "role": "staff",
      "pages": [
        "dashboard",
        "residents",
        "households",
        "accounts",
        "queue",
        "blotter",
        "permits",
        "announcements",
        "officials",
        "reports",
        "settings"
      ]
    }
  ],
  "account": {
    "label": "Account",
    "links": [
      {
        "label": "Sign out",
        "do": "logout",
        "to": "login"
      }
    ]
  },
  "flow": {
    "labels": [
      "Request form",
      "Confirmation",
      "Status"
    ],
    "pages": {
      "request": 1,
      "confirm": 2,
      "status": 3
    }
  },
  "pages": {
    "login": {
      "type": "login",
      "public": true,
      "guest": true,
      "title": "Sign in",
      "sub": "Use your barangay account.",
      "button": "Sign in",
      "fields": [
        {
          "label": "Email",
          "type": "email"
        },
        {
          "label": "Password",
          "type": "password"
        }
      ],
      "signup": {
        "label": "No account yet?",
        "link": "Create account",
        "to": "signup"
      },
      "firstRun": "No accounts exist yet. Create the first account: it becomes the barangay administrator."
    },
    "signup": {
      "type": "form",
      "public": true,
      "guest": true,
      "bare": true,
      "title": "Create account",
      "sub": "Resident registration. Staff must verify your account before you can sign in.",
      "firstRun": {
        "title": "Create administrator account",
        "sub": "This first account becomes the barangay administrator and is verified automatically."
      },
      "form": "signup",
      "back": {
        "label": "Back to sign in",
        "to": "login"
      }
    },
    "signupdone": {
      "type": "receipt",
      "public": true,
      "bare": true,
      "source": "accounts",
      "title": "Account created",
      "sub": "Registration received.",
      "label": "Your registration number",
      "empty": {
        "sub": "No registration yet.",
        "label": "Create an account",
        "to": "signup"
      },
      "lines": [
        "<b>{name}</b>",
        "{email}",
        "Role: {role}",
        "Residents can sign in after staff verification."
      ],
      "buttons": [
        {
          "label": "Go to sign in",
          "to": "login",
          "cls": "gold"
        }
      ]
    },
    "dashboard": {
      "type": "dashboard",
      "roles": [
        "staff"
      ],
      "nav": "Dashboard",
      "title": "Dashboard",
      "sub": "Overview for {name}.",
      "stats": [
        {
          "label": "Residents",
          "source": "residents",
          "calc": "count"
        },
        {
          "label": "Households",
          "source": "residents",
          "calc": "unique",
          "key": "hh"
        },
        {
          "label": "Pending requests",
          "source": "requests",
          "calc": "where",
          "filter": {
            "key": "status",
            "notIn": [
              "Ready for pickup",
              "Rejected"
            ]
          }
        },
        {
          "label": "Accounts to verify",
          "source": "accounts",
          "calc": "where",
          "filter": {
            "key": "status",
            "in": [
              "Pending verification"
            ]
          }
        },
        {
          "label": "Open blotter cases",
          "source": "blotter",
          "calc": "where",
          "filter": {
            "key": "status",
            "notIn": [
              "Settled"
            ]
          }
        },
        {
          "label": "Business permits",
          "source": "permits",
          "calc": "count"
        },
        {
          "label": "Certificates issued",
          "source": "requests",
          "calc": "where",
          "filter": {
            "key": "control",
            "exists": true
          }
        }
      ],
      "panels": [
        {
          "type": "records",
          "title": "Requests waiting for action",
          "source": "requests",
          "filter": {
            "key": "status",
            "notIn": [
              "Ready for pickup",
              "Rejected"
            ]
          },
          "line": "<b>{ref}</b> {name}",
          "tag": "status",
          "empty": "All caught up.",
          "link": {
            "label": "Open request processing",
            "to": "queue"
          }
        },
        {
          "type": "records",
          "title": "Accounts waiting for verification",
          "source": "accounts",
          "filter": {
            "key": "status",
            "in": [
              "Pending verification"
            ]
          },
          "line": "<b>{name}</b> {email}",
          "tag": "status",
          "empty": "No accounts waiting.",
          "link": {
            "label": "Open account verification",
            "to": "accounts"
          }
        }
      ]
    },
    "residents": {
      "type": "table",
      "roles": [
        "staff"
      ],
      "nav": "Residents",
      "title": "Residents",
      "sub": "Resident records and profiles.",
      "source": "residents",
      "empty": "No residents yet. Select “Register resident” to add one.",
      "add": {
        "form": "addRes",
        "label": "Register resident"
      },
      "cols": [
        {
          "label": "ID",
          "key": "id"
        },
        {
          "label": "Name",
          "key": "name"
        },
        {
          "label": "Age",
          "key": "birth",
          "type": "age"
        },
        {
          "label": "Sex",
          "key": "sex"
        },
        {
          "label": "Purok",
          "key": "purok"
        },
        {
          "label": "Household",
          "key": "hh"
        },
        {
          "label": "Voter",
          "key": "voter"
        },
        {
          "label": "",
          "type": "actions",
          "actions": [
            {
              "label": "View",
              "do": "view",
              "cls": "ghost"
            },
            {
              "label": "Edit",
              "do": "edit",
              "form": "editRes",
              "cls": "ghost"
            },
            {
              "label": "Delete",
              "do": "delete",
              "cls": "ghost"
            }
          ]
        }
      ]
    },
    "households": {
      "type": "table",
      "roles": [
        "staff"
      ],
      "nav": "Households",
      "title": "Households",
      "sub": "Grouped automatically from each resident’s household number.",
      "source": "residents",
      "group": "hh",
      "empty": "No households yet. Give residents a household number.",
      "cols": [
        {
          "label": "Household",
          "key": "hh",
          "type": "bold"
        },
        {
          "label": "Purok",
          "key": "purok"
        },
        {
          "label": "Members",
          "key": "members"
        },
        {
          "label": "Names",
          "key": "names"
        }
      ]
    },
    "accounts": {
      "type": "table",
      "roles": [
        "staff"
      ],
      "nav": "Account verification",
      "title": "Account verification",
      "sub": "Verify new resident accounts. Verifying also creates the resident record.",
      "source": "accounts",
      "reverse": true,
      "empty": "No accounts yet.",
      "cols": [
        {
          "label": "Reference",
          "key": "ref"
        },
        {
          "label": "Name",
          "key": "name"
        },
        {
          "label": "Email",
          "key": "email"
        },
        {
          "label": "Role",
          "key": "role"
        },
        {
          "label": "Purok",
          "key": "purok"
        },
        {
          "label": "Created",
          "key": "date"
        },
        {
          "label": "Status",
          "key": "status",
          "type": "tag"
        },
        {
          "label": "",
          "type": "actions",
          "actions": [
            {
              "label": "Verify",
              "do": "verify",
              "when": {
                "key": "status",
                "in": [
                  "Pending verification",
                  "Rejected"
                ]
              }
            },
            {
              "label": "Reject",
              "do": "set",
              "value": "Rejected",
              "cls": "ghost",
              "when": {
                "key": "status",
                "in": [
                  "Pending verification"
                ]
              }
            }
          ]
        }
      ]
    },
    "queue": {
      "type": "table",
      "roles": [
        "staff"
      ],
      "nav": "Request processing",
      "title": "Request processing",
      "sub": "Move each request through the steps. Approval issues the certificate.",
      "source": "requests",
      "reverse": true,
      "empty": "No certificate requests yet.",
      "cols": [
        {
          "label": "Reference",
          "key": "ref"
        },
        {
          "label": "Resident",
          "key": "name"
        },
        {
          "label": "Type",
          "key": "type"
        },
        {
          "label": "Purpose",
          "key": "purpose"
        },
        {
          "label": "Date",
          "key": "date"
        },
        {
          "label": "Status",
          "key": "status",
          "type": "tag"
        },
        {
          "label": "",
          "type": "actions",
          "actions": [
            {
              "label": "Advance",
              "do": "advance",
              "when": {
                "key": "status",
                "in": [
                  "Submitted",
                  "Under review",
                  "Approved"
                ]
              }
            },
            {
              "label": "Reject",
              "do": "edit",
              "form": "reject",
              "cls": "ghost",
              "when": {
                "key": "status",
                "in": [
                  "Submitted",
                  "Under review",
                  "Approved"
                ]
              }
            },
            {
              "label": "Certificate",
              "do": "cert",
              "cls": "ghost",
              "when": {
                "key": "control",
                "exists": true
              }
            }
          ]
        }
      ]
    },
    "blotter": {
      "type": "table",
      "roles": [
        "staff"
      ],
      "nav": "Blotter",
      "title": "Blotter",
      "sub": "Incident records and case status.",
      "source": "blotter",
      "empty": "No blotter entries yet. Select “File blotter entry” to add one.",
      "add": {
        "form": "addBl",
        "label": "File blotter entry"
      },
      "cols": [
        {
          "label": "No.",
          "key": "no"
        },
        {
          "label": "Date",
          "key": "date"
        },
        {
          "label": "Complainant",
          "key": "comp"
        },
        {
          "label": "Respondent",
          "key": "resp"
        },
        {
          "label": "Incident",
          "key": "incident"
        },
        {
          "label": "Status",
          "key": "status",
          "type": "tag"
        },
        {
          "label": "",
          "type": "actions",
          "actions": [
            {
              "label": "Edit",
              "do": "edit",
              "form": "editBl",
              "cls": "ghost"
            },
            {
              "label": "Delete",
              "do": "delete",
              "cls": "ghost"
            }
          ]
        }
      ]
    },
    "permits": {
      "type": "table",
      "roles": [
        "staff"
      ],
      "nav": "Business permits",
      "title": "Business permits",
      "sub": "Barangay clearance for businesses.",
      "source": "permits",
      "empty": "No permit applications yet.",
      "add": {
        "form": "addBp",
        "label": "New permit application"
      },
      "cols": [
        {
          "label": "No.",
          "key": "no"
        },
        {
          "label": "Business",
          "key": "biz"
        },
        {
          "label": "Owner",
          "key": "owner"
        },
        {
          "label": "Type",
          "key": "type"
        },
        {
          "label": "Applied",
          "key": "date"
        },
        {
          "label": "Status",
          "key": "status",
          "type": "tag"
        },
        {
          "label": "",
          "type": "actions",
          "actions": [
            {
              "label": "Edit",
              "do": "edit",
              "form": "editBp",
              "cls": "ghost"
            },
            {
              "label": "Delete",
              "do": "delete",
              "cls": "ghost"
            }
          ]
        }
      ]
    },
    "announcements": {
      "type": "feed",
      "roles": [
        "staff",
        "resident"
      ],
      "manage": "staff",
      "nav": "Announcements",
      "title": "Announcements",
      "sub": "Notices from the barangay.",
      "source": "announcements",
      "empty": "No announcements posted yet.",
      "add": {
        "form": "addAnn",
        "label": "Post announcement"
      },
      "item": {
        "title": "title",
        "tag": "cat",
        "date": "date",
        "body": "body"
      },
      "itemActions": [
        {
          "label": "Edit",
          "do": "edit",
          "form": "editAnn",
          "cls": "ghost"
        },
        {
          "label": "Delete",
          "do": "delete",
          "cls": "ghost"
        }
      ]
    },
    "officials": {
      "type": "cards",
      "roles": [
        "staff"
      ],
      "nav": "Officials",
      "title": "Officials",
      "sub": "Barangay officials directory.",
      "source": "officials",
      "main": "name",
      "secondary": "role",
      "empty": "No officials added yet. Select “Add official” to add one.",
      "add": {
        "form": "addOff",
        "label": "Add official"
      },
      "itemActions": [
        {
          "label": "Edit",
          "do": "edit",
          "form": "editOff",
          "cls": "ghost"
        },
        {
          "label": "Delete",
          "do": "delete",
          "cls": "ghost"
        }
      ]
    },
    "reports": {
      "type": "reports",
      "roles": [
        "staff"
      ],
      "nav": "Reports",
      "title": "Reports",
      "sub": "Live summaries from the records.",
      "charts": [
        {
          "title": "Requests by certificate type",
          "source": "requests",
          "key": "type",
          "list": "cert",
          "unit": 40
        },
        {
          "title": "Cases by status",
          "source": "blotter",
          "key": "status",
          "list": "bstatus",
          "unit": 40
        },
        {
          "title": "Residents by purok",
          "source": "residents",
          "key": "purok",
          "list": "purok",
          "unit": 40
        }
      ]
    },
    "settings": {
      "type": "form",
      "roles": [
        "staff"
      ],
      "nav": "Settings",
      "title": "Settings",
      "sub": "Barangay profile used in the header and on certificates.",
      "form": "settings",
      "buttons": [
        {
          "label": "Load sample data",
          "do": "sample",
          "cls": "ghost"
        },
        {
          "label": "Erase all data",
          "do": "reset",
          "cls": "ghost"
        }
      ]
    },
    "request": {
      "type": "form",
      "roles": [
        "resident"
      ],
      "nav": "New request",
      "title": "Request a certificate",
      "sub": "Your request goes to the barangay staff for processing.",
      "form": "request",
      "aside": {
        "title": "Before you submit",
        "text": "Bring a valid ID and proof of residency when you pick up the certificate. You will get a reference number to track the request."
      }
    },
    "confirm": {
      "type": "receipt",
      "roles": [
        "resident"
      ],
      "navAs": "request",
      "title": "Request received",
      "sub": "Your request was submitted.",
      "label": "Your reference number",
      "empty": {
        "sub": "No request yet.",
        "label": "Start a request",
        "to": "request"
      },
      "lines": [
        "{type} for <b>{name}</b>",
        "Purpose: {purpose}",
        "Date: {date}"
      ],
      "buttons": [
        {
          "label": "Track status",
          "to": "status",
          "cls": "gold"
        },
        {
          "label": "My requests",
          "to": "myrequests",
          "cls": "ghost"
        }
      ]
    },
    "myrequests": {
      "type": "table",
      "roles": [
        "resident"
      ],
      "nav": "My requests",
      "title": "My requests",
      "sub": "Everything you have requested and its status.",
      "source": "requests",
      "mine": "accountRef",
      "reverse": true,
      "empty": "You have no requests yet. Select “New request” to start.",
      "add": {
        "to": "request",
        "label": "New request"
      },
      "cols": [
        {
          "label": "Reference",
          "key": "ref"
        },
        {
          "label": "Type",
          "key": "type"
        },
        {
          "label": "Purpose",
          "key": "purpose"
        },
        {
          "label": "Date",
          "key": "date"
        },
        {
          "label": "Status",
          "key": "status",
          "type": "tag"
        },
        {
          "label": "",
          "type": "actions",
          "actions": [
            {
              "label": "Track",
              "do": "track",
              "cls": "ghost"
            },
            {
              "label": "View certificate",
              "do": "cert",
              "when": {
                "key": "status",
                "in": [
                  "Ready for pickup"
                ]
              }
            },
            {
              "label": "Cancel request",
              "do": "delete",
              "cls": "ghost",
              "when": {
                "key": "status",
                "in": [
                  "Submitted"
                ]
              }
            }
          ]
        }
      ]
    },
    "status": {
      "type": "status",
      "roles": [
        "resident"
      ],
      "navAs": "myrequests",
      "title": "Track my request",
      "sub": "{ref} · {type}",
      "rejected": "Your request was rejected.",
      "empty": {
        "sub": "You have no request yet.",
        "label": "Start a request",
        "to": "request"
      },
      "info": {
        "title": "What happens next",
        "text": "Staff update this status as they process your request. When it is ready for pickup you can view the certificate here.",
        "button": "View certificate",
        "link": {
          "label": "Back to my requests",
          "to": "myrequests"
        }
      }
    }
  },
  "forms": {
    "signup": {
      "target": "accounts",
      "idKey": "ref",
      "prefix": "ACC-",
      "pad": 4,
      "today": "date",
      "ok": "Create account",
      "passwordKey": "password",
      "defaults": {
        "role": "resident",
        "status": "Pending verification"
      },
      "firstRun": {
        "role": "staff",
        "status": "Verified"
      },
      "then": {
        "route": "signupdone",
        "remember": true
      },
      "rules": [
        {
          "type": "unique",
          "keys": [
            "email"
          ],
          "msg": "An account with this email already exists."
        },
        {
          "type": "pastDate",
          "key": "birth",
          "msg": "Birthdate cannot be in the future."
        },
        {
          "type": "min",
          "key": "password",
          "n": 6,
          "msg": "Password must be at least 6 characters."
        },
        {
          "type": "match",
          "keys": [
            "password",
            "confirm"
          ],
          "msg": "Passwords do not match."
        }
      ],
      "fields": [
        {
          "label": "Full name",
          "key": "name"
        },
        {
          "label": "Birthdate",
          "key": "birth",
          "type": "date"
        },
        {
          "label": "Sex",
          "key": "sex",
          "type": "select",
          "list": "sex"
        },
        {
          "label": "Purok",
          "key": "purok",
          "type": "select",
          "list": "purok"
        },
        {
          "label": "Address",
          "key": "address"
        },
        {
          "label": "Email",
          "key": "email",
          "type": "email"
        },
        {
          "label": "Password",
          "key": "password",
          "type": "password",
          "noStore": true
        },
        {
          "label": "Confirm password",
          "key": "confirm",
          "type": "password",
          "noStore": true
        }
      ]
    },
    "addRes": {
      "target": "residents",
      "idKey": "id",
      "prefix": "RES-",
      "pad": 4,
      "title": "Register resident",
      "ok": "Register",
      "msg": "Resident saved.",
      "rules": [
        {
          "type": "unique",
          "keys": [
            "name",
            "birth"
          ],
          "msg": "This resident is already registered."
        },
        {
          "type": "pastDate",
          "key": "birth",
          "msg": "Birthdate cannot be in the future."
        }
      ],
      "fields": [
        {
          "label": "Full name",
          "key": "name"
        },
        {
          "label": "Birthdate",
          "key": "birth",
          "type": "date"
        },
        {
          "label": "Sex",
          "key": "sex",
          "type": "select",
          "list": "sex"
        },
        {
          "label": "Purok",
          "key": "purok",
          "type": "select",
          "list": "purok"
        },
        {
          "label": "Household no.",
          "key": "hh",
          "required": false
        },
        {
          "label": "Address",
          "key": "address",
          "required": false
        },
        {
          "label": "Registered voter",
          "key": "voter",
          "type": "select",
          "list": "yesno"
        }
      ]
    },
    "editRes": {
      "extends": "addRes",
      "title": "Edit resident",
      "ok": "Save changes",
      "msg": "Resident updated."
    },
    "addBl": {
      "target": "blotter",
      "idKey": "no",
      "prefix": "BL-",
      "pad": 4,
      "title": "File blotter entry",
      "ok": "File entry",
      "msg": "Blotter entry saved.",
      "fields": [
        {
          "label": "Date",
          "key": "date",
          "type": "date",
          "default": "today"
        },
        {
          "label": "Complainant",
          "key": "comp"
        },
        {
          "label": "Respondent",
          "key": "resp"
        },
        {
          "label": "Incident",
          "key": "incident",
          "type": "textarea",
          "required": true
        },
        {
          "label": "Status",
          "key": "status",
          "type": "select",
          "list": "bstatus"
        }
      ]
    },
    "editBl": {
      "extends": "addBl",
      "title": "Edit blotter entry",
      "ok": "Save changes",
      "msg": "Blotter entry updated."
    },
    "addBp": {
      "target": "permits",
      "idKey": "no",
      "prefix": "BP-",
      "pad": 4,
      "today": "date",
      "title": "New permit application",
      "ok": "Submit application",
      "msg": "Permit saved.",
      "fields": [
        {
          "label": "Owner",
          "key": "owner"
        },
        {
          "label": "Business name",
          "key": "biz"
        },
        {
          "label": "Type",
          "key": "type",
          "type": "select",
          "list": "ptype"
        },
        {
          "label": "Status",
          "key": "status",
          "type": "select",
          "list": "pstatus"
        }
      ]
    },
    "editBp": {
      "extends": "addBp",
      "title": "Edit permit",
      "ok": "Save changes",
      "msg": "Permit updated."
    },
    "addAnn": {
      "target": "announcements",
      "idKey": "id",
      "prefix": "ANN-",
      "pad": 4,
      "today": "date",
      "title": "Post announcement",
      "ok": "Post",
      "msg": "Announcement saved.",
      "fields": [
        {
          "label": "Title",
          "key": "title"
        },
        {
          "label": "Category",
          "key": "cat",
          "type": "select",
          "list": "acat"
        },
        {
          "label": "Details",
          "key": "body",
          "type": "textarea",
          "required": true
        }
      ]
    },
    "editAnn": {
      "extends": "addAnn",
      "title": "Edit announcement",
      "ok": "Save changes",
      "msg": "Announcement updated."
    },
    "addOff": {
      "target": "officials",
      "idKey": "id",
      "prefix": "OFF-",
      "pad": 4,
      "title": "Add official",
      "ok": "Add",
      "msg": "Official saved.",
      "fields": [
        {
          "label": "Full name",
          "key": "name"
        },
        {
          "label": "Position",
          "key": "role"
        }
      ]
    },
    "editOff": {
      "extends": "addOff",
      "title": "Edit official",
      "ok": "Save changes",
      "msg": "Official updated."
    },
    "reject": {
      "target": "requests",
      "title": "Reject request",
      "ok": "Reject request",
      "msg": "Request rejected.",
      "apply": {
        "status": "Rejected"
      },
      "fields": [
        {
          "label": "Reason",
          "key": "reason",
          "type": "textarea",
          "required": true
        }
      ]
    },
    "settings": {
      "single": true,
      "ok": "Save settings",
      "msg": "Settings saved.",
      "fields": [
        {
          "label": "Barangay name",
          "key": "name"
        },
        {
          "label": "City or municipality",
          "key": "city",
          "required": false
        },
        {
          "label": "Signatory on certificates",
          "key": "signer"
        },
        {
          "label": "Signatory title",
          "key": "signerTitle"
        }
      ]
    },
    "request": {
      "target": "requests",
      "idKey": "ref",
      "prefix": "REQ-",
      "pad": 4,
      "today": "date",
      "ownerKey": "accountRef",
      "ok": "Submit request",
      "defaults": {
        "status": "Submitted"
      },
      "then": {
        "route": "confirm",
        "remember": true
      },
      "fields": [
        {
          "label": "Full name",
          "key": "name",
          "default": "user.name"
        },
        {
          "label": "Certificate type",
          "key": "type",
          "type": "select",
          "list": "cert"
        },
        {
          "label": "Purpose",
          "key": "purpose",
          "placeholder": "e.g. Employment"
        },
        {
          "label": "Contact number",
          "key": "contact"
        },
        {
          "label": "Release option",
          "key": "rel",
          "type": "select",
          "list": "release"
        },
        {
          "label": "Valid ID (mock upload)",
          "type": "file",
          "required": false
        }
      ]
    }
  },
  "details": {
    "residents": {
      "title": "name",
      "close": "Close",
      "fields": [
        {
          "label": "ID",
          "key": "id"
        },
        {
          "label": "Sex",
          "key": "sex"
        },
        {
          "label": "Age",
          "key": "birth",
          "type": "age"
        },
        {
          "label": "Purok",
          "key": "purok"
        },
        {
          "label": "Household",
          "key": "hh"
        },
        {
          "label": "Address",
          "key": "address"
        },
        {
          "label": "Registered voter",
          "key": "voter"
        }
      ]
    }
  },
  "issueAt": "Approved",
  "roleHome": {
    "staff": "dashboard",
    "resident": "myrequests"
  },
  "certificate": {
    "close": "Close",
    "lines": [
      "<div><small>Republic of the Philippines</small></div>",
      "<div><small>{barangay}{cityPart}</small></div>",
      "<h3>{type}</h3>",
      "<div><small>Control no. {control}</small></div>",
      "<p>To whom it may concern: this certifies that <b>{name}</b> is a resident of {barangay} and is known to this office as a person of good standing in the community.</p>",
      "<p>Issued on {issued} for <b>{purpose}</b>.</p>",
      "<p style=\"text-align:right;margin-top:30px\"><b>{signer}</b><br>{signerTitle}</p>"
    ],
    "prefix": "BRGY-"
  },
  "accountStatus": {
    "pending": "Pending verification",
    "rejected": "Rejected",
    "verified": "Verified"
  },
  "roles": {
    "staff": "staff",
    "resident": "resident"
  },
  "ui": {
    "search": "Search or filter",
    "none": "(none)",
    "dash": "—",
    "loadSample": "Load sample data"
  }
};
