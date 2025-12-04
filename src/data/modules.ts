import { Module } from '@/types';

export const modules: Module[] = [
  {
    id: 'normal',
    title: 'Normal Anatomy & Histology',
    shortTitle: 'Normal',
    description: 'Terminal duct-lobular unit, myoepithelial vs epithelial cells, stroma patterns',
    icon: 'microscope',
    route: '/normal',
    color: 'bg-blue-500'
  },
  {
    id: 'benign',
    title: 'Benign Breast Lesions',
    shortTitle: 'Benign',
    description: 'Cysts, fibroadenoma, sclerosing adenosis, usual ductal hyperplasia',
    icon: 'circle-check',
    route: '/benign',
    color: 'bg-green-500'
  },
  {
    id: 'atypical',
    title: 'Atypical Lesions',
    shortTitle: 'Atypical',
    description: 'ADH, ALH, LCIS - architectural and cytologic features',
    icon: 'alert-triangle',
    route: '/atypical',
    color: 'bg-yellow-500'
  },
  {
    id: 'insitu',
    title: 'In Situ Carcinoma',
    shortTitle: 'In Situ',
    description: 'DCIS patterns, nuclear grades, LCIS variants',
    icon: 'hexagon',
    route: '/insitu',
    color: 'bg-orange-500'
  },
  {
    id: 'invasive',
    title: 'Invasive Carcinomas',
    shortTitle: 'Invasive',
    description: 'Ductal NST, lobular, tubular, mucinous, and special-type carcinomas',
    icon: 'octagon',
    route: '/invasive',
    color: 'bg-red-500'
  },
  {
    id: 'biomarkers',
    title: 'Biomarkers',
    shortTitle: 'Biomarkers',
    description: 'ER/PR interpretation, HER2 scoring (0/1+/2+/3+), E-cadherin, Ki-67',
    icon: 'flask-conical',
    route: '/biomarkers',
    color: 'bg-purple-500'
  },
  {
    id: 'calcifications',
    title: 'Calcifications',
    shortTitle: 'Calcifications',
    description: 'Morphologies, pathology correlation, concordance concepts',
    icon: 'gem',
    route: '/calcifications',
    color: 'bg-cyan-500'
  },
  {
    id: 'margins',
    title: 'Margins & Gross',
    shortTitle: 'Margins',
    description: 'Lumpectomy orientation, inking, margin assessment',
    icon: 'ruler',
    route: '/margins',
    color: 'bg-indigo-500'
  },
  {
    id: 'ihc',
    title: 'IHC & Molecular',
    shortTitle: 'IHC',
    description: 'Myoepithelial markers, biomarker panels, gene alterations (conceptual)',
    icon: 'dna',
    route: '/ihc',
    color: 'bg-pink-500'
  },
  {
    id: 'pitfalls',
    title: 'Pitfalls',
    shortTitle: 'Pitfalls',
    description: 'ADH vs DCIS, LCIS variants, benign mimics, HER2 interpretation',
    icon: 'shield-alert',
    route: '/pitfalls',
    color: 'bg-rose-500'
  },
  {
    id: 'cases',
    title: 'Integrated Cases',
    shortTitle: 'Cases',
    description: 'Synthetic cases integrating morphology and biomarkers',
    icon: 'file-text',
    route: '/cases',
    color: 'bg-teal-500'
  },
  {
    id: 'assessment',
    title: 'Assessment',
    shortTitle: 'Assessment',
    description: 'Session-only quizzes and case-based questions',
    icon: 'clipboard-check',
    route: '/assessment',
    color: 'bg-violet-500'
  }
];
