export interface SelectionQA {
  question: string;
  answer: string;
}

export interface RelatedGuideLink {
  label: string;
  href: string;
}

export interface ComparisonRow {
  criteria: string;
  primary: string;
  alternative: string;
}

export interface ProductComparison {
  title: string;
  primaryLabel: string;
  alternativeLabel: string;
  rows: ComparisonRow[];
}

export interface ProductGuide {
  slug: string;
  heading: string;
  distinctionNote?: string;
  items: SelectionQA[];
  comparison?: ProductComparison;
  quotationInputs: string[];
  relatedLinks: RelatedGuideLink[];
}

export const PRODUCT_GUIDES: Record<string, ProductGuide> = {
  "automatic-sliding-gate": {
    slug: "automatic-sliding-gate",
    heading: "Selection & Quotation Guide: Automatic Sliding Gate",
    distinctionNote:
      "Need only a motor for an existing gate? Explore the Sliding Gate Motor page separately. If side run-back space is shorter than the opening, compare Telescopic Sliding Gates.",
    items: [
      {
        question: "Can I motorise my existing manual sliding gate?",
        answer:
          "Often yes, provided the gate rolls smoothly on a sound rail and frame. Share a short video or clear photographs of the track and wheels along with the clear opening width, estimated gate weight, and expected daily operating cycles so we can assess whether a retrofit motor or mechanical correction is required.",
      },
      {
        question: "How do I choose between a conventional sliding gate, telescopic gate, or swing gate?",
        answer:
          "A conventional single-leaf sliding gate requires unobstructed side run-back space along the wall. When side space is restricted, a telescopic multi-panel sliding gate reduces required stacking length. If there is no side wall pocket but sufficient clear arc inside the premises, a swing gate may be considered.",
      },
      {
        question: "Can RFID or access control be connected to an automatic sliding gate?",
        answer:
          "RFID readers, push buttons, loop detectors, or existing access controllers can be evaluated based on your controller model, credential type, and entry/exit workflow. Share those details before ordering so compatibility and wiring scope can be confirmed.",
      },
    ],
    comparison: {
      title: "Quick Comparison: Conventional Sliding vs Telescopic Gate",
      primaryLabel: "Automatic Sliding Gate",
      alternativeLabel: "Telescopic Sliding Gate",
      rows: [
        { criteria: "Side run-back space", primary: "Needs unobstructed run-back matching the leaf width", alternative: "Shorter side pocket via overlapping leaves" },
        { criteria: "Panel layout", primary: "Single leaf (or bi-parting pair)", alternative: "Two- or three-panel synchronised leaves" },
        { criteria: "Best fit", primary: "Sites with straight free wall length", alternative: "Wide openings with limited side wall room" },
        { criteria: "Existing gate retrofit", primary: "Motor-only assessment possible on sound track", alternative: "Requires panel & track compatibility check" },
      ],
    },
    quotationInputs: [
      "Clear opening width and gate height",
      "Available unobstructed side run-back length",
      "Estimated gate leaf weight and material (new gate vs existing gate retrofit)",
      "Condition of ground rail, guide rollers, and wheels (photos help)",
      "Approximate daily operating cycles and truck/vehicle clearance needs",
      "Desired controls (remote, push button, photocell, or RFID integration)",
    ],
    relatedLinks: [
      { label: "Sliding Gate Motor (operator only)", href: "/products/sliding-gate-motor" },
      { label: "Telescopic Sliding Gate (limited side space)", href: "/products/telescopic-sliding-gate" },
      { label: "Automatic Swing Gate", href: "/products/automatic-swing-gate" },
      { label: "Confirm site scope via Contact", href: "/contact" },
    ],
  },

  "telescopic-sliding-gate": {
    slug: "telescopic-sliding-gate",
    heading: "Selection & Quotation Guide: Telescopic Sliding Gate",
    distinctionNote:
      "Telescopic gates stack overlapping leaves along a shorter side pocket. They are different from hinged swing gates, perpendicular corner gates, and scissor retractable gates.",
    items: [
      {
        question: "How much side space do I need compared with a conventional sliding gate?",
        answer:
          "Measure both the clear opening width and the unobstructed wall length on each side where the panels will stack. Telescopic leaves reduce the required run-back compared with a single-leaf slider, though exact stacking length depends on panel count, overlap, and site drawing — no fixed percentage is guaranteed before measurement.",
      },
      {
        question: "When should I request a two-panel versus three-panel telescopic layout?",
        answer:
          "Panel count depends on the total opening width, available pocket length, and desired opening speed. Sharing a rough sketch with pillar positions and any obstructions (columns, drainage, meter rooms) allows us to recommend the practical arrangement.",
      },
    ],
    comparison: {
      title: "Selection Guide: Telescopic vs Folding / Perpendicular Gates",
      primaryLabel: "Telescopic Sliding Gate",
      alternativeLabel: "Folding / Corner Gate",
      rows: [
        { criteria: "Movement path", primary: "Straight overlapping linear travel", alternative: "Panels fold together or turn a 90° corner" },
        { criteria: "Space constraint", primary: "Short straight side pocket", alternative: "Minimal pocket or corner wall turn" },
        { criteria: "Required input", primary: "Opening width & pocket length", alternative: "Dimensioned sketch showing hinge sweep or turn" },
      ],
    },
    quotationInputs: [
      "Clear opening width and required height",
      "Free unobstructed side pocket length on left and right sides",
      "Any wall offsets, pillars, pipes, or slope along the track line",
      "Preferred panel configuration (if known) and wicket-door requirement",
      "Expected daily cycles and access-control preference",
    ],
    relatedLinks: [
      { label: "Automatic Sliding Gate (conventional)", href: "/products/automatic-sliding-gate" },
      { label: "Sliding Gate Motor", href: "/products/sliding-gate-motor" },
      { label: "Request layout check via Contact", href: "/contact" },
    ],
  },

  "automatic-swing-gate": {
    slug: "automatic-swing-gate",
    heading: "Selection & Quotation Guide: Automatic Swing Gate",
    distinctionNote:
      "Swing gates pivot on hinges and require a clear opening arc. Do not confuse with telescopic or straight sliding gates. For motorising an existing hinged gate only, visit the Swing Gate Motor page.",
    items: [
      {
        question: "Is there enough clearance for single-leaf or double-leaf swing opening?",
        answer:
          "Check whether the gate opens inward or outward and confirm the entire swing arc is free of parked vehicles, ramps, or slope rise. Double-leaf designs split the opening into shorter arcs compared with a single wide leaf.",
      },
      {
        question: "Should I request a complete swing gate or only an operator?",
        answer:
          "If your existing MS or steel hinged gate has strong pillars and smooth hinges, a swing-gate motor retrofit may be sufficient. If structural fabrication is needed, specify that you want a complete gate plus automation.",
      },
    ],
    quotationInputs: [
      "Width and height of each leaf (single or double leaf)",
      "Hinge position, pillar dimensions, and clear photograph of hinges",
      "Opening direction (inward/outward) and driveway slope",
      "Estimated leaf weight and daily operating frequency",
      "New gate + motor vs operator-only retrofit",
    ],
    relatedLinks: [
      { label: "Swing Gate Motor (operator only)", href: "/products/swing-gate-motor" },
      { label: "Automatic Sliding Gate", href: "/products/automatic-sliding-gate" },
      { label: "Confirm site scope via Contact", href: "/contact" },
    ],
  },

  "sliding-gate-motor": {
    slug: "sliding-gate-motor",
    heading: "Selection & Quotation Guide: Sliding Gate Motor",
    distinctionNote:
      "This page covers the sliding gate operator/drive — not a complete fabricated sliding gate structure.",
    items: [
      {
        question: "Are you replacing an existing motor or automating a manual sliding gate for the first time?",
        answer:
          "For a replacement, share a clear photo of the existing motor nameplate and gear rack. For first-time automation of a manual gate, confirm that the gate moves freely by hand and share its estimated weight, travel length, and daily cycles.",
      },
      {
        question: "What if I already purchased a motor and only need installation?",
        answer:
          "Please state clearly in your enquiry whether you are requesting motor supply with installation or installation-only scope. Availability, compatibility, and site-visit terms for customer-supplied units are confirmed case by case.",
      },
    ],
    comparison: {
      title: "Motor-Only Retrofit vs Complete Gate Supply",
      primaryLabel: "Sliding Gate Motor (Operator)",
      alternativeLabel: "Complete Automatic Sliding Gate",
      rows: [
        { criteria: "When to choose", primary: "Existing manual gate rolls smoothly on sound track", alternative: "New entrance or damaged existing structure" },
        { criteria: "Key details needed", primary: "Track/wheel photos, gate weight, nameplate (if replacing)", alternative: "Clear opening, run-back, height & finish" },
        { criteria: "Scope separation", primary: "Drive & control accessories only", alternative: "Gate fabrication plus automation" },
      ],
    },
    quotationInputs: [
      "New supply + installation vs replacement vs installation-only request",
      "Existing motor nameplate photo (if replacing or already purchased)",
      "Gate type, clear opening width, and estimated leaf weight",
      "Existing rack condition and available power supply at the gate post",
      "Cycles per hour and safety accessory needs (photocells, remotes, manual release)",
    ],
    relatedLinks: [
      { label: "Automatic Sliding Gate (complete gate)", href: "/products/automatic-sliding-gate" },
      { label: "Swing Gate Motor (hinged gates)", href: "/products/swing-gate-motor" },
      { label: "Confirm motor scope via Contact", href: "/contact" },
    ],
  },

  "swing-gate-motor": {
    slug: "swing-gate-motor",
    heading: "Selection & Quotation Guide: Swing Gate Motor",
    distinctionNote:
      "Swing gate actuators are for hinged swing gates only — they are not interchangeable with sliding gate rack-and-pinion motors.",
    items: [
      {
        question: "What details are needed to size a swing gate actuator?",
        answer:
          "Send the width of each gate leaf, approximate weight, hinge offset from the pillar edge, and a photo of the pillar and hinges. Geometry directly affects the actuator stroke and mounting bracket selection.",
      },
    ],
    quotationInputs: [
      "Single-leaf or double-leaf configuration and width of each leaf",
      "Estimated leaf weight and construction (solid sheet vs open grille)",
      "Hinge setback distance and photos of pillars/hinges",
      "Power supply location and desired remote/access-control options",
    ],
    relatedLinks: [
      { label: "Automatic Swing Gate (complete gate)", href: "/products/automatic-swing-gate" },
      { label: "Sliding Gate Motor (sliding gates)", href: "/products/sliding-gate-motor" },
      { label: "Confirm actuator scope via Contact", href: "/contact" },
    ],
  },

  "rolling-shutter-motor": {
    slug: "rolling-shutter-motor",
    heading: "Selection & Quotation Guide: Rolling Shutter Motor",
    distinctionNote:
      "This page covers the shutter drive/motor unit. For a complete new shutter curtain, guides, and barrel assembly, view Motorized Rolling Shutters.",
    items: [
      {
        question: "Can my existing manual rolling shutter be fitted with a motor?",
        answer:
          "Suitability depends on the existing curtain weight, shaft/barrel condition, side headroom, and mounting clearance. Share opening dimensions and a photo of the top shaft area before confirming retrofit feasibility.",
      },
    ],
    quotationInputs: [
      "Clear shutter opening width and height",
      "Curtain material/profile and estimated weight (or existing barrel photo)",
      "Available side room and headroom near the shaft",
      "Operating frequency and manual override / power-failure backup preference",
    ],
    relatedLinks: [
      { label: "Motorized Rolling Shutters (complete shutter)", href: "/products/motorized-rolling-shutter" },
      { label: "Confirm motor retrofit via Contact", href: "/contact" },
    ],
  },

  "glass-sliding-door": {
    slug: "glass-sliding-door",
    heading: "Selection & Quotation Guide: Automatic Glass Sliding Door Motor",
    distinctionNote:
      "This page focuses on the automatic glass sliding door motor/operator mechanism — confirm separately if complete glass panels and aluminium framing are also required.",
    items: [
      {
        question: "Do you need only the sensor operator or the complete glass entrance?",
        answer:
          "Let us know whether glass panels and track framing already exist at the opening. Operator sizing depends on moving-panel weight, clear width, lintel support, and sensor type (motion, push button, or access control).",
      },
    ],
    quotationInputs: [
      "Operator-only retrofit vs complete glass entrance requirement",
      "Clear opening width, panel count, and approximate glass panel weight",
      "Lintel/transom structure and available headroom for operator header",
      "Desired activation sensors and safety requirements",
    ],
    relatedLinks: [
      { label: "Industrial Door", href: "/products/industiral-door" },
      { label: "Confirm entrance scope via Contact", href: "/contact" },
    ],
  },

  "motorized-rolling-shutter": {
    slug: "motorized-rolling-shutter",
    heading: "Selection & Quotation Guide: Motorized Rolling Shutter",
    distinctionNote:
      "Pricing and installation inclusions (taxes, transport, civil work, scaffolding) are confirmed only in a formal quotation — no fixed per-square-foot rate is listed online.",
    items: [
      {
        question: "What determines the price of a motorized rolling shutter with installation?",
        answer:
          "Quotation depends on clear opening width and height, curtain material/gauge (e.g., GI, MS, or alternate specifications confirmed on enquiry), motor capacity, manual override, power availability, site access height, and delivery location.",
      },
      {
        question: "Do you need a complete shutter or only a motor for an existing shutter?",
        answer:
          "If your existing shutter curtain and guides are in good condition, a Rolling Shutter Motor retrofit may reduce total scope. Specify whether this is a new opening or a conversion.",
      },
    ],
    comparison: {
      title: "Complete Motorized Shutter vs Shutter Motor Retrofit",
      primaryLabel: "Motorized Rolling Shutter",
      alternativeLabel: "Rolling Shutter Motor Only",
      rows: [
        { criteria: "Scope", primary: "Curtain, guides, barrel & drive assembly", alternative: "Drive unit fitted to existing barrel/curtain" },
        { criteria: "Site check", primary: "Clear opening size, headroom & exposure", alternative: "Existing barrel condition, weight & side room" },
        { criteria: "Quotation factors", primary: "Material/gauge, size, drive & installation height", alternative: "Compatibility, duty cycle & manual override" },
      ],
    },
    quotationInputs: [
      "Clear opening width and height (and number of shutters)",
      "Preferred curtain material/profile and indoor vs exterior exposure",
      "Drive preference, daily cycles, and manual override requirement",
      "Installation height, power point availability, and site access conditions",
      "Supply-only vs supply and installation scope + delivery location",
    ],
    relatedLinks: [
      { label: "Rolling Shutter Motor (drive only)", href: "/products/rolling-shutter-motor" },
      { label: "Industrial Door", href: "/products/industiral-door" },
      { label: "Request formal quotation via Contact", href: "/contact" },
    ],
  },

  "industiral-door": {
    slug: "industiral-door",
    heading: "Selection & Quotation Guide: Industrial Door",
    items: [
      {
        question: "Which overhead or industrial door track layout fits your roof structure?",
        answer:
          "Clear lintel height, side room, and ceiling/roof slope determine whether a standard, high-lift, or vertical-lift arrangement is feasible. Share interior photos showing beams, piping, or overhead cranes near the opening.",
      },
      {
        question: "How is an industrial door different from a perimeter factory gate?",
        answer:
          "Industrial doors close building wall openings such as warehouse bays or production partitions, whereas automatic sliding or swing gates control outer compound/perimeter vehicle entry.",
      },
    ],
    quotationInputs: [
      "Clear opening width and height",
      "Lintel clearance (headroom), left/right side room, and roof slope",
      "Door application (loading bay, production partition, internal vs exterior)",
      "Traffic type (forklift, pedestrian, vehicle) and estimated daily cycles",
      "Photos of interior walls and overhead obstructions",
    ],
    relatedLinks: [
      { label: "Motorized Rolling Shutters", href: "/products/motorized-rolling-shutter" },
      { label: "Garage Doors", href: "/products/garage-door" },
      { label: "Confirm door type via Contact", href: "/contact" },
    ],
  },

  "garage-door": {
    slug: "garage-door",
    heading: "Selection & Quotation Guide: Garage Door",
    items: [
      {
        question: "Do you need a complete garage door system or only an opener/motor?",
        answer:
          "Confirm whether you already have a sectional or rolling garage door with balanced springs, or if a complete new door assembly is required. Headroom and ceiling depth are critical for overhead track clearance.",
      },
    ],
    quotationInputs: [
      "Clear opening width and height",
      "Available headroom above the lintel and side room",
      "Existing door type and spring condition (if motor-only request)",
      "Preferred operation (remote control, wall switch, manual release)",
    ],
    relatedLinks: [
      { label: "Industrial Door", href: "/products/industiral-door" },
      { label: "Motorized Rolling Shutters", href: "/products/motorized-rolling-shutter" },
      { label: "Request quotation via Contact", href: "/contact" },
    ],
  },

  "hydraulic-dock-leveles": {
    slug: "hydraulic-dock-leveles",
    heading: "Selection & Quotation Guide: Hydraulic Dock Leveler",
    items: [
      {
        question: "How do pit layout and truck-bed height range affect dock leveler selection?",
        answer:
          "The platform length and pit depth must match the vertical difference between your warehouse dock floor and the lowest/highest truck beds you load. Share your civil pit drawing (or confirm if a pit is not yet cast) before finalizing sizing.",
      },
      {
        question: "What forklift information is required for a safe quotation?",
        answer:
          "Provide the maximum laden forklift weight (forklift plus heaviest pallet/load), axle configuration if known, and expected daily loading pattern. Capacities and lip options (hinged vs telescopic) are confirmed only against your actual requirement.",
      },
    ],
    quotationInputs: [
      "Existing civil pit drawing or confirmation of new pit construction",
      "Dock platform height and lowest/highest truck-bed heights",
      "Maximum laden forklift weight and pallet/material handling equipment used",
      "Number of loading bays and expected daily loading cycles",
      "Whether dock bumpers, wheel chocks, or dock shelters are also required",
    ],
    relatedLinks: [
      { label: "Industrial Door (for loading bays)", href: "/products/industiral-door" },
      { label: "Request dock sizing via Contact", href: "/contact" },
    ],
  },

  "folding-boom": {
    slug: "folding-boom",
    heading: "Selection & Quotation Guide: Automatic Folding Boom Barrier",
    distinctionNote:
      "A folding (articulated) boom barrier is a vehicle-lane arm designed for low-headroom ceilings such as basement parking — it is NOT a sliding-folding perimeter gate.",
    items: [
      {
        question: "When should I choose a folding boom arm instead of a straight boom arm?",
        answer:
          "A straight arm needs vertical clearance above the barrier equal to its length when raised. Where basement beams, canopies, or soffits limit ceiling height, a folding/articulated arm bends to clear the overhead obstruction.",
      },
    ],
    quotationInputs: [
      "Clear lane width and exact ceiling/beam height above the barrier housing",
      "Peak vehicles per hour and opening speed expectation",
      "Existing RFID/card reader, push-button, or loop-detector integration",
      "Indoor basement vs outdoor weather exposure",
    ],
    relatedLinks: [
      { label: "Advertising Boom Barriers", href: "/products/advertising-boom" },
      { label: "Automatic Rising Bollard", href: "/products/rising-bollard" },
      { label: "Confirm headroom check via Contact", href: "/contact" },
    ],
  },

  "advertising-boom": {
    slug: "advertising-boom",
    heading: "Selection & Quotation Guide: Advertising Boom Barrier",
    items: [
      {
        question: "What should be checked before installing branded boom barrier panels?",
        answer:
          "Confirm the lane width, available panel space, and wind exposure at outdoor entry lanes. Share whether access-control readers or parking ticketing integration are part of the scope.",
      },
    ],
    quotationInputs: [
      "Lane width and number of entry/exit lanes",
      "Panel/branding area expectation and indoor vs outdoor wind exposure",
      "Daily vehicle traffic volume",
      "Control method (remote, push button, RFID, or existing controller)",
    ],
    relatedLinks: [
      { label: "Automatic Folding Boom Barrier", href: "/products/folding-boom" },
      { label: "Automatic Rising Bollard", href: "/products/rising-bollard" },
      { label: "Request quotation via Contact", href: "/contact" },
    ],
  },

  "rising-bollard": {
    slug: "rising-bollard",
    heading: "Selection & Quotation Guide: Automatic Rising Bollard",
    distinctionNote:
      "No crash/impact rating is assumed or implied unless supported by exact project documentation.",
    items: [
      {
        question: "What civil details should be reviewed before quoting rising bollards?",
        answer:
          "Bollards require underground sleeve depth, drainage provision, and clearance from existing utilities/cables. Share lane width, desired spacing, and operating frequency so the layout can be verified.",
      },
    ],
    quotationInputs: [
      "Lane width and number of bollards per lane",
      "Underground utility clearance and drainage availability",
      "Daily operating frequency and power supply location",
      "Control method (remote, guard booth switch, or access-control integration)",
    ],
    relatedLinks: [
      { label: "Automatic Folding Boom Barrier", href: "/products/folding-boom" },
      { label: "Advertising Boom Barriers", href: "/products/advertising-boom" },
      { label: "Confirm civil scope via Contact", href: "/contact" },
    ],
  },

  "flat-belt-conveyors": {
    slug: "flat-belt-conveyors",
    heading: "Selection & Quotation Guide: Flat Belt Conveyor",
    distinctionNote:
      "For elevated transfers between floors or mezzanines, compare Incline Belt Conveyor and Cleated Belt Conveyor. For level machine-to-machine carton transfer, compare Horizontal Belt Conveyor.",
    items: [
      {
        question: "What item details are required for a flat belt conveyor quote?",
        answer:
          "Provide the smallest and largest item base dimensions, maximum unit weight, required belt width, conveyor length, and transfer heights at both ends. This ensures stable support without tipping or gap snagging.",
      },
    ],
    quotationInputs: [
      "Smallest/largest item dimensions and base surface type (carton, tray, pouch)",
      "Maximum weight per item and total distributed load on the belt",
      "Required belt width, total length, and infeed/outfeed working heights",
      "Desired belt speed or variable-speed drive requirement",
      "Power supply and dry vs wash-down environment details",
    ],
    relatedLinks: [
      { label: "Horizontal Belt Conveyor", href: "/products/horizontal-belt-conveyor" },
      { label: "Incline Belt Conveyor", href: "/products/incline-belt-conveyor" },
      { label: "Cleated Belt Conveyor", href: "/products/cleated-belt-conveyor" },
      { label: "Request layout quote via Contact", href: "/contact" },
    ],
  },

  "horizontal-belt-conveyor": {
    slug: "horizontal-belt-conveyor",
    heading: "Selection & Quotation Guide: Horizontal Belt Conveyor",
    items: [
      {
        question: "What should be specified for level machine-to-machine or box-printing transfer?",
        answer:
          "Share exact infeed and outfeed transfer heights, line speed (or fixed vs adjustable speed), product base flatness, and any side-guide or sensor mounting requirements along the frame.",
      },
    ],
    quotationInputs: [
      "Conveyor length, belt width, and exact working height",
      "Item dimensions, weight, and spacing/throughput rate",
      "Speed range requirement (fixed vs VFD adjustable)",
      "Side guides, stoppers, or printer/inspection mounting needs",
    ],
    relatedLinks: [
      { label: "Flat Belt Conveyor", href: "/products/flat-belt-conveyors" },
      { label: "Incline Belt Conveyor", href: "/products/incline-belt-conveyor" },
      { label: "Cleated Belt Conveyor", href: "/products/cleated-belt-conveyor" },
      { label: "Request layout quote via Contact", href: "/contact" },
    ],
  },

  "incline-belt-conveyor": {
    slug: "incline-belt-conveyor",
    heading: "Selection & Quotation Guide: Incline Belt Conveyor",
    distinctionNote:
      "If cartons or components tend to slip back on the required angle, compare a Cleated Belt Conveyor option.",
    items: [
      {
        question: "What measurements are needed to size an inclined conveyor?",
        answer:
          "Share the required vertical rise, available horizontal floor run, infeed/discharge heights, and product base friction. These determine the incline angle and whether a high-grip belt or cleats are needed to prevent rollback.",
      },
    ],
    quotationInputs: [
      "Vertical rise (elevation difference) and available horizontal run length",
      "Infeed and discharge heights",
      "Item dimensions, maximum load, and base material (rollback concern)",
      "Desired throughput rate and power supply",
    ],
    relatedLinks: [
      { label: "Cleated Belt Conveyor (for rollback prevention)", href: "/products/cleated-belt-conveyor" },
      { label: "Horizontal Belt Conveyor (level transfer)", href: "/products/horizontal-belt-conveyor" },
      { label: "Flat Belt Conveyor", href: "/products/flat-belt-conveyors" },
      { label: "Request incline sizing via Contact", href: "/contact" },
    ],
  },

  "cleated-belt-conveyor": {
    slug: "cleated-belt-conveyor",
    heading: "Selection & Quotation Guide: Cleated Belt Conveyor",
    items: [
      {
        question: "When should I choose cleats on an inclined belt conveyor?",
        answer:
          "Cleats help prevent cartons, pouches, or loose components from sliding backward on steeper inclines. Share item size, shape, and orientation so cleat height, spacing, and sidewall needs can be confirmed before quoting.",
      },
    ],
    quotationInputs: [
      "Item dimensions, weight, and whether items are boxed, bagged, or loose",
      "Required vertical rise, horizontal run, and discharge height",
      "Throughput rate and feeding method (manual vs hopper/machine)",
      "Environment details and power supply",
    ],
    relatedLinks: [
      { label: "Incline Belt Conveyor", href: "/products/incline-belt-conveyor" },
      { label: "Flat Belt Conveyor", href: "/products/flat-belt-conveyors" },
      { label: "Horizontal Belt Conveyor", href: "/products/horizontal-belt-conveyor" },
      { label: "Request cleated belt quote via Contact", href: "/contact" },
    ],
  },
};

export function getProductGuide(slug: string): ProductGuide | null {
  return PRODUCT_GUIDES[slug] ?? null;
}
