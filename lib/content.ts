export const processStages = [
  {
    name: 'Drawing Review & Material Prep',
    description: 'Approved drawings, revisions and BOMs are verified; incoming steel sheet and pipe are inspected and cut to size.',
    image: '/images/process-raw-material.png',
  },
  {
    name: 'Sheet Metal Forming & Corrugation',
    description: 'High-accuracy press forming produces 24-flute radiator panels and corrugated fins with uniform geometry.',
    image: '/images/process-forming.png',
  },
  {
    name: 'Welding & Fabrication',
    description: 'Panels are seam welded and joined to header pipes, or tanks are laser-cut, CNC-bent and fabricated under one roof.',
    image: '/images/process-welding.png',
  },
  {
    name: 'Surface Treatment & Coating',
    description: 'Internal flushing with IS 10026 insulating varnish; external degreasing, SA 2-1/2 shot blasting and multi-coat painting.',
    image: '/images/process-surface.png',
  },
  {
    name: 'Quality Inspection & Testing',
    description: 'Air pressure testing at 2 kg/cm² underwater for 30 minutes, plus DFT, adhesion, profile and dimensional checks.',
    image: '/images/process-inspection.png',
  },
  {
    name: 'Final Packaging & Dispatch',
    description: 'Final marking, blanking, protective export-grade packing and dispatch verification for domestic and global delivery.',
    image: '/images/process-dispatch.png',
  },
]

export const qualityChecks = [
  { name: 'Drawing & Material Verification', description: 'Approved drawing, revision and incoming material condition verified before production.' },
  { name: 'Dimensional Inspection', description: 'First-off approval and critical dimensions verified against the approved customer drawing.' },
  { name: 'Welding & Workmanship Inspection', description: 'Visual examination of seam, header and structural welds at every stage.' },
  { name: 'Underwater Air Pressure Testing', description: 'Every radiator pressure tested with air at 2 kg/cm² under water for 30 minutes.' },
  { name: 'Surface Profile & Coating Checks', description: 'SA 2-1/2 blast profile, DFT coating thickness, adhesion / pull-off, dust tape and vacuum tests.' },
  { name: 'Final Marking & Packing Verification', description: 'Identification, quantity, protective export-grade packing and dispatch documentation verified.' },
]

export const surfaceTreatment = {
  internal:
    'Internal surfaces are cleaned with pressurised air to remove hard particles, followed by solvent cleaning to eliminate dust or residue. Depending on customer specification, assemblies are flushed with compatible insulating varnish (IS 10026), hot-oil-resistant coating, or transformer oil.',
  external:
    'External surfaces undergo degreasing to remove oil, grease and contaminants, then shot blasting to achieve the SA 2-1/2 cleanliness and surface profile. Radiators are flow- or spray-coated using Zinc Primer, Zinc-Rich Primer, MIO, Epoxy or Polyurethane (PU) paint in approved shades and DFT under schemes including PS-3, PS-4, PS-5, PS-8 and C3, C4, C5M, C5H, CX.',
  testing:
    'Standard integrity test: air pressure testing at 2 kg/cm² under water for 30 minutes (or per approved customer specification), supported by surface-profile gauge, DFT meter, adhesion/pull-off test, dust-contamination tape test and vacuum test.',
}

export const industries = [
  {
    slug: 'transformers',
    name: 'Power & Distribution Transformers',
    description: 'Engineered radiators, corrugated tanks and components supporting power and distribution transformers up to 400 kV class.',
    image: '/images/industry-transformers.png',
  },
  {
    slug: 'renewable',
    name: 'Renewable Energy — Solar & Wind',
    description: 'Cooling solutions for inverter-duty, step-up and collector transformers powering solar and wind energy projects.',
    image: '/images/industry-solar.png',
  },
  {
    slug: 'transmission',
    name: 'Power Utilities & Substations',
    description: 'Reliable transformer cooling assemblies supplied to state electricity boards, utilities and grid substations.',
    image: '/images/industry-transmission.png',
  },
  {
    slug: 'industrial',
    name: 'Industrial & Infrastructure Projects',
    description: 'Robust radiators and fabricated components built for demanding industrial and infrastructure power systems.',
    image: '/images/industry-industrial.png',
  },
  {
    slug: 'generation',
    name: 'EPC & Turnkey Power Projects',
    description: 'Dependable scheduling, inspection coordination and documentation for EPC and turnkey power contractors.',
    image: '/images/industry-generation.png',
  },
  {
    slug: 'solar',
    name: 'Transformer OEMs & Global Export Markets',
    description: 'Export-grade manufacturing, custom packing and responsive coordination serving leading OEMs in India and worldwide.',
    image: '/images/industry-renewable.png',
  },
]

export const clients = [
  { name: 'Atlanta Electricals Ltd', logo: '/images/clients/atlanta-electricals.png' },
  { name: 'Schneider Electric', logo: '/images/clients/schneider-electric.svg' },
  { name: 'Voltamp Transformers Ltd', logo: '/images/clients/voltamp.svg' },
  { name: 'Suzlon Energy', logo: '/images/clients/suzlon.svg' },
  { name: 'Ornet Transformers Pvt Ltd', logo: '/images/clients/ornet.png' },
  { name: 'De Volttrans Pvt Ltd', logo: '/images/clients/devoltrans.png' },
  { name: 'CG Power and Industrial Solutions', logo: '/images/clients/cg-power.svg' },
  { name: 'Skipperseil Ltd', logo: '/images/clients/skipperseil.png' },
  { name: 'Toshiba', logo: '/images/clients/toshiba.svg' },
  { name: 'Wilson Power', logo: '/images/clients/wilson-power.svg' },
  { name: 'Vidhut Transformers', logo: '/images/clients/vidhut.png' },
  { name: 'Transfix India (Cahors)', logo: '/images/clients/cahors.png' },
  { name: 'Federal Transformers — Abu Dhabi', logo: '/images/clients/federal-transformers.png' },
  { name: 'Al-Jizzi Transformers — Oman', logo: '/images/clients/al-jizzi.png' },
  { name: 'Tesla Transformers (India) Ltd', logo: '/images/clients/tesla-transformers.png' },
]

export const whyTecharsh = [
  'Nearly two decades of focused manufacturing experience (since 2007).',
  'Custom manufacturing to approved customer drawings and specifications.',
  'Stage-wise control of material, dimensions, welding, coating and final inspection.',
  'Responsive coordination from enquiry and development through dispatch.',
  'Continuous investment in technology, people, process discipline and improvement.',
  'A long-term partnership approach centred on quality and dependable delivery.',
]

export const coreValues = [
  { title: 'Integrity', text: 'We communicate honestly, honour commitments and take ownership of outcomes.' },
  { title: 'Quality', text: 'We build quality into material selection, processes, inspection and documentation.' },
  { title: 'Customer Commitment', text: 'We understand that our performance directly affects our customer’s delivery and reputation.' },
  { title: 'Continuous Improvement', text: 'We upgrade technology, skills and systems to meet evolving market expectations.' },
  { title: 'Respect for People', text: 'We value the safety, dedication and development of our team and associates.' },
  { title: 'Long-Term Partnership', text: 'We prefer relationships earned through consistency over short-term transactions.' },
]

export const galleryImages = [
  { src: '/images/factory-exterior.png', alt: 'Techarsh factory exterior', caption: 'Factory exterior' },
  { src: '/images/about-factory.png', alt: 'Radiator manufacturing floor', caption: 'Manufacturing floor' },
  { src: '/images/process-forming.png', alt: 'Press forming machinery', caption: 'Machinery' },
  { src: '/images/process-welding.png', alt: 'Welding a radiator panel', caption: 'Welding operations' },
  { src: '/images/process-inspection.png', alt: 'Dimensional inspection of a panel', caption: 'Quality inspection' },
  { src: '/images/product-transformer-radiator.png', alt: 'Finished transformer radiator', caption: 'Finished products' },
  { src: '/images/process-dispatch.png', alt: 'Radiators packed for dispatch', caption: 'Packaging & dispatch' },
]

export const documents = [
  { title: 'Techarsh Company Brochure (Official)', category: 'Company Brochure', file: '/downloads/Techarsh_Company_Brochure.pdf' },
]
