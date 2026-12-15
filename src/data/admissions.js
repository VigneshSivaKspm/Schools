export const ADMISSION_STAGES = [
  {
    stage: '01',
    title: 'Explore the School',
    description:
      'Review the academic programmes, educational philosophy and campus information.',
    icon: 'Compass',
    accent: '#E87967',
  },
  {
    stage: '02',
    title: 'Initial Enquiry',
    description:
      'Understand the relevant school information and the appropriate admission process.',
    icon: 'BookOpen',
    accent: '#A86E08',
  },
  {
    stage: '03',
    title: 'Campus Interaction',
    description:
      'Discuss the possibility of visiting the school and interacting with relevant representatives.',
    icon: 'Users',
    accent: '#28775C',
  },
  {
    stage: '04',
    title: 'Admission Documentation',
    description:
      'Review the documentation and eligibility requirements specified by a real institution.',
    icon: 'FileText',
    accent: '#2349A8',
  },
  {
    stage: '05',
    title: 'Admission Confirmation',
    description:
      "Follow the institution's actual admission procedures and applicable requirements.",
    icon: 'GraduationCap',
    accent: '#14234A',
  },
];

export const SAMPLE_DOCUMENTS_CHECKLIST = [
  'Birth certificate',
  'Previous school records, where applicable',
  'Transfer certificate, where applicable',
  'Parent or guardian documentation, where applicable',
  'Other documents specified by the institution',
];

export const DIVISION_GRADE_OPTIONS = {
  Kindergarten: ['Pre-KG', 'LKG', 'UKG'],
  'Primary School': ['Grade I', 'Grade II', 'Grade III', 'Grade IV', 'Grade V'],
  'Middle School': ['Grade VI', 'Grade VII', 'Grade VIII'],
  'Secondary School': ['Grade IX', 'Grade X'],
  'Senior Secondary School': ['Grade XI', 'Grade XII'],
};

export const SAMPLE_ACADEMIC_YEARS = [
  'Upcoming Academic Year',
  'Following Academic Year',
  'Exploring Future Options',
];

export const TRANSPORTATION_PREFERENCES = [
  'Interested in School Transportation Information',
  'Not Required',
  'Not Yet Decided',
];

export const CAMPUS_VISIT_INTERESTS = [
  'Interested in Campus Information',
  'Interested in an Illustrative Campus Tour',
  'Exploring School Options',
];

export const ADMISSION_NOTICES = {
  feeNotice:
    'Actual fee information, admission eligibility and required documents must be confirmed directly with the relevant educational institution.',
  documentNotice:
    'Sample checklist only — no documents are collected or uploaded here. Actual requirements depend on the institution, grade and applicable rules.',
  demoHeaderWarning:
    'Demo interface only. Please do not enter any personal information about a child, parent or guardian.',
  previewSubmitMessage:
    'This is a school website demonstration. No personal information has been collected, no admission application has been submitted and no campus visit has been scheduled.',
};
