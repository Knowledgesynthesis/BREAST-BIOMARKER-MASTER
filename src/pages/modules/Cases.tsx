import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { FileText } from 'lucide-react';
import { useState } from 'react';

// Synthetic case data
const syntheticCases = [
  {
    id: 1,
    title: 'Case 1: Core Biopsy with Cribriform Pattern',
    clinical: '52-year-old woman with clustered calcifications on screening mammography',
    morphology: 'Ductal proliferation with monotonous cells forming rigid cribriform spaces, measuring 3mm in extent',
    biomarkers: { ER: '95% strong positive', PR: '80% strong positive', HER2: 'Not performed on in situ lesion', Ecadherin: 'Positive (retained)' },
    question: 'What is the most appropriate diagnosis?',
    options: ['ADH', 'Low-grade DCIS', 'Intermediate-grade DCIS', 'UDH'],
    correct: 1,
    rationale: 'Monotonous cells with cribriform pattern measuring >2mm = low-grade DCIS. If this were <2mm, it would be ADH. The cytology is low-grade, not intermediate. UDH would show heterogeneous cells.'
  },
  {
    id: 2,
    title: 'Case 2: Invasive Carcinoma with Special Features',
    clinical: '68-year-old woman with palpable mass',
    morphology: 'Well-formed tubules (>90% of tumor) with single cell layer and apical snouts. Small infiltrative carcinoma, 8mm.',
    biomarkers: { ER: '100% strong positive', PR: '95% strong positive', HER2: '0', Ki67: '5%' },
    question: 'What is the special type and prognosis?',
    options: ['IDC NST - intermediate prognosis', 'Tubular carcinoma - excellent prognosis', 'Mucinous carcinoma - excellent prognosis', 'Lobular carcinoma - variable prognosis'],
    correct: 1,
    rationale: 'Well-formed tubules in >90% of tumor = tubular carcinoma. This special type has excellent prognosis, typically ER+/PR+/HER2-, and is usually grade 1.'
  },
  {
    id: 3,
    title: 'Case 3: Lobular Neoplasia Challenge',
    clinical: 'Incidental finding on core biopsy for calcifications',
    morphology: 'Small uniform cells filling and distending >50% of lobular units. Discohesive cells with some intracytoplasmic lumina.',
    biomarkers: { ER: 'Positive', PR: 'Positive', HER2: 'Not applicable', Ecadherin: 'Complete loss' },
    question: 'What is the diagnosis?',
    options: ['ALH', 'Classic LCIS', 'Pleomorphic LCIS', 'DCIS in lobules'],
    correct: 1,
    rationale: 'E-cadherin loss confirms lobular phenotype. Complete filling and distention >50% = LCIS (not ALH which is <50%). Small uniform cells = classic type (not pleomorphic). DCIS would be E-cadherin positive.'
  },
  {
    id: 4,
    title: 'Case 4: HER2 Scoring Exercise',
    clinical: 'Invasive ductal carcinoma, NST type',
    morphology: 'High-grade invasive carcinoma with solid nests and minimal tubule formation',
    biomarkers: { ER: 'Negative', PR: 'Negative', HER2: 'Strong complete circumferential membrane staining in 60% of tumor cells', Ki67: '45%' },
    question: 'What is the HER2 score?',
    options: ['HER2 1+', 'HER2 2+', 'HER2 3+', 'HER2 0'],
    correct: 2,
    rationale: 'Strong COMPLETE circumferential membrane staining in >10% = HER2 3+. This is a triple-negative except for HER2 (ER-/PR-/HER2+), also called HER2-enriched subtype.'
  },
  {
    id: 5,
    title: 'Case 5: Sclerosing Lesion vs Invasion',
    clinical: 'Mammographic architectural distortion',
    morphology: 'Compressed glands in dense sclerotic stroma. Lobular architecture visible at low power.',
    biomarkers: { p63: 'Positive around all glands', SMM: 'Positive', ER: 'Not needed', HER2: 'Not needed' },
    question: 'What is the diagnosis?',
    options: ['Invasive ductal carcinoma', 'Sclerosing adenosis', 'Tubular carcinoma', 'Radial scar'],
    correct: 1,
    rationale: 'Preserved myoepithelial layer (p63+, SMM+) and lobular architecture = sclerosing adenosis (benign). Invasive carcinoma would lack myoepithelial markers. Tubular carcinoma would be p63-negative.'
  },
  {
    id: 6,
    title: 'Case 6: High-Grade DCIS with Necrosis',
    clinical: 'Linear branching calcifications on mammogram',
    morphology: 'Solid sheets of pleomorphic cells filling ducts with central comedo-type necrosis. Nuclei >3x RBC size.',
    biomarkers: { ER: '10% weak positive', PR: 'Negative', HER2: '3+', Ki67: '60%' },
    question: 'What is the nuclear grade and pattern?',
    options: ['Low-grade cribriform DCIS', 'Intermediate-grade solid DCIS', 'High-grade solid/comedo DCIS', 'Micropapillary DCIS'],
    correct: 2,
    rationale: 'Pleomorphic nuclei >3x RBC with comedo necrosis = high-grade. Solid growth pattern with necrosis = solid/comedo type. Linear branching calcifications correlate with comedo necrosis.'
  }
];

export default function Cases() {
  const [selectedCase, setSelectedCase] = useState<number | null>(null);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showRationale, setShowRationale] = useState(false);

  const handleSelectCase = (caseId: number) => {
    setSelectedCase(caseId);
    setSelectedAnswer(null);
    setShowRationale(false);
  };

  const handleSelectAnswer = (optionIndex: number) => {
    setSelectedAnswer(optionIndex);
    setShowRationale(true);
  };

  const currentCase = syntheticCases.find(c => c.id === selectedCase);

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-teal-500 text-white">
          <FileText size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Integrated Cases</h1>
          <p className="text-muted-foreground">
            Synthetic case-based learning integrating morphology and biomarkers
          </p>
        </div>
      </div>

      <div className="p-4 bg-teal-500/10 border border-teal-500/20 rounded-lg">
        <p className="text-sm font-semibold text-teal-900 dark:text-teal-100">
          These synthetic cases integrate morphologic features with biomarker results to practice
          diagnostic reasoning. All cases are educational simulations.
        </p>
      </div>

      {!selectedCase ? (
        <div className="grid gap-3">
          <h2 className="text-xl font-semibold">Select a Case</h2>
          {syntheticCases.map((case_) => (
            <Card
              key={case_.id}
              className="cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => handleSelectCase(case_.id)}
            >
              <CardHeader>
                <CardTitle className="text-lg">{case_.title}</CardTitle>
                <p className="text-sm text-muted-foreground">{case_.clinical}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      ) : currentCase ? (
        <div className="space-y-4">
          <Button
            variant="outline"
            onClick={() => {
              setSelectedCase(null);
              setSelectedAnswer(null);
              setShowRationale(false);
            }}
          >
            ← Back to Case List
          </Button>

          <Card>
            <CardHeader>
              <CardTitle>{currentCase.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <h4 className="font-semibold mb-1">Clinical History:</h4>
                <p className="text-sm text-muted-foreground">{currentCase.clinical}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-1">Morphology:</h4>
                <p className="text-sm text-muted-foreground">{currentCase.morphology}</p>
              </div>

              <div>
                <h4 className="font-semibold mb-2">Biomarkers:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {Object.entries(currentCase.biomarkers).map(([key, value]) => (
                    <div key={key} className="p-2 bg-muted/30 rounded text-sm">
                      <span className="font-semibold">{key}:</span> {value}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>{currentCase.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-2">
                {currentCase.options.map((option, index) => (
                  <Button
                    key={index}
                    variant={selectedAnswer === index ? 'default' : 'outline'}
                    className="w-full justify-start"
                    onClick={() => handleSelectAnswer(index)}
                  >
                    {String.fromCharCode(65 + index)}. {option}
                  </Button>
                ))}
              </div>

              {showRationale && (
                <div className={`p-4 rounded-lg border ${
                  selectedAnswer === currentCase.correct
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-red-500/10 border-red-500/30'
                }`}>
                  <h5 className="font-semibold mb-2">
                    {selectedAnswer === currentCase.correct ? '✓ Correct!' : '✗ Incorrect'}
                  </h5>
                  <p className="text-sm text-muted-foreground">
                    <span className="font-semibold">Correct Answer: </span>
                    {currentCase.options[currentCase.correct]}
                  </p>
                  <p className="text-sm text-muted-foreground mt-2">
                    <span className="font-semibold">Rationale: </span>
                    {currentCase.rationale}
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      ) : null}

      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
          Educational Note: All cases are synthetic simulations for learning purposes only.
          Not for clinical diagnosis or patient care decisions.
        </p>
      </div>
    </div>
  );
}
