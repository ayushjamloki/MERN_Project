export const TECHS = [
  {
    id: "t1",
    name: "Ramesh Rawat",
    zone: "Rajpur Rd",
    skills: ["AC", "Geyser"],
    load: 2,
    maxLoad: 5,
    online: true,
  },
  {
    id: "t2",
    name: "Deepak Negi",
    zone: "Jakhan",
    skills: ["RO", "Plumbing"],
    load: 1,
    maxLoad: 4,
    online: true,
  },
  {
    id: "t3",
    name: "Suresh Bisht",
    zone: "ISBT",
    skills: ["AC", "Electrical"],
    load: 4,
    maxLoad: 5,
    online: false,
  },
];

export const INITIAL_JOBS = [
  {
    id: "JOB-104",
    customerName: "Ankit Sharma",
    phone: "+91 98765 43210",
    zone: "Rajpur Rd",
    serviceType: "AC",
    urgency: "Emergency",
    status: "UNASSIGNED", // UNASSIGNED | ASSIGNED | ON_THE_WAY | IN_PROGRESS | COMPLETED
    assignedTechId: null,
    amount: 799,
    paymentMode: null,
    slot: "Today, 2:00 PM",
  },
  {
    id: "JOB-105",
    customerName: "Meena Joshi",
    phone: "+91 98111 22334",
    zone: "Jakhan",
    serviceType: "RO",
    urgency: "Normal",
    status: "ASSIGNED",
    assignedTechId: "t2",
    amount: 550,
    paymentMode: null,
    slot: "Today, 4:00 PM",
  },
];

export const STATUS_FLOW = [
  "UNASSIGNED",
  "ASSIGNED",
  "ON_THE_WAY",
  "IN_PROGRESS",
  "COMPLETED",
];
