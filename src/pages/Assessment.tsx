import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ClipboardCheck } from 'lucide-react';
import { useState } from 'react';
import { useAssessmentStore } from '@/store/useAssessmentStore';

interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  category: string;
}

const assessmentQuestions: Question[] = [
  {
    id: 1,
    question: 'Which marker is most useful for confirming the presence of myoepithelial cells?',
    options: ['ER', 'HER2', 'p63', 'Ki-67'],
    correctAnswer: 2,
    explanation: 'p63 is a nuclear marker that highlights myoepithelial cells. Its presence confirms benign or in situ lesions, while absence indicates invasion.',
    category: 'IHC'
  },
  {
    id: 2,
    question: 'What is the primary difference between ADH and low-grade DCIS?',
    options: ['Nuclear grade', 'E-cadherin expression', 'Extent of involvement', 'HER2 status'],
    correctAnswer: 2,
    explanation: 'ADH and low-grade DCIS have identical cytology and architecture. The distinction is based on extent: ADH is <2mm, while DCIS is ≥2mm.',
    category: 'Atypical/In Situ'
  },
  {
    id: 3,
    question: 'Which finding confirms a lobular rather than ductal phenotype?',
    options: ['ER positivity', 'E-cadherin loss', 'HER2 amplification', 'High Ki-67'],
    correctAnswer: 1,
    explanation: 'E-cadherin loss is the hallmark of lobular lesions (ALH, LCIS, ILC). Ductal lesions retain E-cadherin expression.',
    category: 'Biomarkers'
  },
  {
    id: 4,
    question: 'What HER2 score requires reflex FISH/ISH testing?',
    options: ['HER2 0', 'HER2 1+', 'HER2 2+', 'HER2 3+'],
    correctAnswer: 2,
    explanation: 'HER2 2+ is equivocal and requires FISH/ISH testing to determine true HER2 status. 0 and 1+ are negative, 3+ is positive.',
    category: 'Biomarkers'
  },
  {
    id: 5,
    question: 'Which feature is characteristic of sclerosing adenosis rather than invasive carcinoma?',
    options: ['Loss of myoepithelial layer', 'Lobular architecture at low power', 'Desmoplastic stroma', 'Single cell layer'],
    correctAnswer: 1,
    explanation: 'Sclerosing adenosis maintains lobular architecture at low power and preserves the myoepithelial layer. Invasive carcinoma lacks both.',
    category: 'Benign vs Malignant'
  },
  {
    id: 6,
    question: 'What is the standard margin criterion for invasive carcinoma in breast conservation?',
    options: ['≥2mm', '≥5mm', 'No ink on tumor', '≥10mm'],
    correctAnswer: 2,
    explanation: 'For invasive carcinoma, "no ink on tumor" is the SSO-ASTRO guideline for adequate margins. DCIS requires ≥2mm.',
    category: 'Margins'
  },
  {
    id: 7,
    question: 'Linear/branching calcifications on mammography most suggest:',
    options: ['Benign fibrocystic change', 'Low-grade DCIS', 'High-grade DCIS with necrosis', 'Sclerosing adenosis'],
    correctAnswer: 2,
    explanation: 'Linear/branching (casting) calcifications are highly suspicious for high-grade DCIS with comedo necrosis, where calcium forms in necrotic debris.',
    category: 'Calcifications'
  },
  {
    id: 8,
    question: 'What percentage of nuclear staining defines ER positivity?',
    options: ['≥1%', '≥10%', '≥30%', '≥50%'],
    correctAnswer: 0,
    explanation: 'Per ASCO/CAP guidelines, ≥1% nuclear staining qualifies as ER positive. This low threshold ensures patients who might benefit from hormonal therapy are identified.',
    category: 'Biomarkers'
  },
  {
    id: 9,
    question: 'Which special-type carcinoma has the best prognosis?',
    options: ['Metaplastic carcinoma', 'Micropapillary carcinoma', 'Tubular carcinoma', 'IDC-NST Grade 3'],
    correctAnswer: 2,
    explanation: 'Tubular carcinoma has excellent prognosis with >95% survival. It is typically grade 1, ER+/PR+/HER2-, and has low recurrence risk.',
    category: 'Invasive Carcinomas'
  },
  {
    id: 10,
    question: 'What is the hallmark feature of invasive lobular carcinoma?',
    options: ['Tubule formation', 'Single-file linear pattern', 'Cribriform architecture', 'Comedo necrosis'],
    correctAnswer: 1,
    explanation: 'ILC characteristically shows single-file linear strands of dyscohesive cells due to E-cadherin loss. This is the classic growth pattern.',
    category: 'Invasive Carcinomas'
  },
  {
    id: 11,
    question: 'Which feature distinguishes usual ductal hyperplasia (UDH) from low-grade DCIS?',
    options: ['E-cadherin expression', 'Cell size heterogeneity', 'Myoepithelial layer', 'ER status'],
    correctAnswer: 1,
    explanation: 'UDH shows heterogeneous cells of varying sizes and irregular spaces. DCIS has monotonous uniform cells with geometric patterns.',
    category: 'Benign vs Atypical'
  },
  {
    id: 12,
    question: 'Classic LCIS is best characterized by:',
    options: ['Large pleomorphic cells', 'E-cadherin positive', 'Complete filling of acini with small uniform cells', 'Comedo necrosis'],
    correctAnswer: 2,
    explanation: 'Classic LCIS shows complete filling and distention of acini by small, uniform, dyscohesive cells with E-cadherin loss.',
    category: 'Atypical Lesions'
  }
];

export default function Assessment() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [quizCompleted, setQuizCompleted] = useState(false);

  const { currentScore, totalQuestions, incrementScore, incrementTotal, resetSession } = useAssessmentStore();

  const startQuiz = () => {
    resetSession();
    setQuizStarted(true);
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowExplanation(false);
    setQuizCompleted(false);
  };

  const handleAnswer = (answerIndex: number) => {
    if (showExplanation) return; // Prevent changing answer after viewing explanation

    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    incrementTotal();

    if (answerIndex === assessmentQuestions[currentQuestion].correctAnswer) {
      incrementScore();
    }
  };

  const nextQuestion = () => {
    if (currentQuestion < assessmentQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    } else {
      setQuizCompleted(true);
    }
  };

  const question = assessmentQuestions[currentQuestion];

  if (!quizStarted) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-lg bg-violet-500 text-white">
            <ClipboardCheck size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Assessment</h1>
            <p className="text-muted-foreground">
              Test your knowledge - Session-only, no tracking
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Breast Pathology Knowledge Assessment</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-sm text-muted-foreground">
              This assessment contains {assessmentQuestions.length} multiple-choice questions covering
              various topics in breast pathology and biomarker interpretation.
            </p>

            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
              <h5 className="font-semibold mb-2">Assessment Features:</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• {assessmentQuestions.length} questions covering all modules</li>
                <li>• Immediate feedback after each question</li>
                <li>• Detailed explanations for learning</li>
                <li>• Session-only scoring (not saved)</li>
                <li>• No time limit - learn at your own pace</li>
              </ul>
            </div>

            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <p className="text-sm font-semibold mb-1">Important Note:</p>
              <p className="text-sm text-muted-foreground">
                Your score is for this session only and will reset when you close or refresh the page.
                No data is collected or stored.
              </p>
            </div>

            <Button onClick={startQuiz} size="lg" className="w-full">
              Start Assessment
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (quizCompleted) {
    const percentage = Math.round((currentScore / totalQuestions) * 100);
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center gap-3">
          <div className="p-3 rounded-lg bg-violet-500 text-white">
            <ClipboardCheck size={32} />
          </div>
          <div>
            <h1 className="text-3xl font-bold">Assessment Complete!</h1>
            <p className="text-muted-foreground">
              Session results - not saved
            </p>
          </div>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Your Session Score</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center py-6">
              <div className="text-6xl font-bold text-primary mb-2">
                {percentage}%
              </div>
              <div className="text-xl text-muted-foreground">
                {currentScore} out of {totalQuestions} correct
              </div>
            </div>

            <div className={`p-4 rounded-lg ${
              percentage >= 80 ? 'bg-green-500/10 border border-green-500/30' :
              percentage >= 60 ? 'bg-yellow-500/10 border border-yellow-500/30' :
              'bg-red-500/10 border border-red-500/30'
            }`}>
              <p className="text-sm font-semibold mb-1">
                {percentage >= 80 ? 'Excellent work!' :
                 percentage >= 60 ? 'Good effort!' :
                 'Keep learning!'}
              </p>
              <p className="text-sm text-muted-foreground">
                {percentage >= 80 ? 'You demonstrate strong understanding of breast pathology concepts.' :
                 percentage >= 60 ? 'Review the modules where you had difficulty to strengthen your knowledge.' :
                 'Consider reviewing the educational modules and trying the assessment again.'}
              </p>
            </div>

            <div className="flex gap-3">
              <Button onClick={startQuiz} className="flex-1">
                Retake Assessment
              </Button>
              <Button onClick={() => setQuizStarted(false)} variant="outline" className="flex-1">
                Back to Start
              </Button>
            </div>

            <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <p className="text-sm text-muted-foreground">
                Remember: This score is for this session only and will not be saved.
                Use this assessment as a learning tool to identify areas for further study.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-violet-500 text-white">
          <ClipboardCheck size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Assessment</h1>
          <p className="text-muted-foreground">
            Question {currentQuestion + 1} of {assessmentQuestions.length}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Progress: {currentQuestion + 1} / {assessmentQuestions.length}</span>
        <span>Session Score: {currentScore} / {totalQuestions}</span>
      </div>

      <div className="w-full bg-muted rounded-full h-2">
        <div
          className="bg-primary h-2 rounded-full transition-all"
          style={{ width: `${((currentQuestion + 1) / assessmentQuestions.length) * 100}%` }}
        />
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <CardTitle className="text-lg mb-2">{question.question}</CardTitle>
              <span className="text-sm text-muted-foreground bg-muted px-2 py-1 rounded">
                {question.category}
              </span>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            {question.options.map((option, index) => (
              <Button
                key={index}
                variant={
                  showExplanation
                    ? index === question.correctAnswer
                      ? 'default'
                      : selectedAnswer === index
                      ? 'destructive'
                      : 'outline'
                    : selectedAnswer === index
                    ? 'default'
                    : 'outline'
                }
                className="w-full justify-start text-left h-auto py-3"
                onClick={() => handleAnswer(index)}
                disabled={showExplanation}
              >
                <span className="font-semibold mr-2">{String.fromCharCode(65 + index)}.</span>
                {option}
                {showExplanation && index === question.correctAnswer && (
                  <span className="ml-auto">✓</span>
                )}
              </Button>
            ))}
          </div>

          {showExplanation && (
            <div className={`p-4 rounded-lg border ${
              selectedAnswer === question.correctAnswer
                ? 'bg-green-500/10 border-green-500/30'
                : 'bg-red-500/10 border-red-500/30'
            }`}>
              <h5 className="font-semibold mb-2">
                {selectedAnswer === question.correctAnswer ? '✓ Correct!' : '✗ Incorrect'}
              </h5>
              <p className="text-sm text-muted-foreground mb-2">
                <span className="font-semibold">Correct Answer: </span>
                {question.options[question.correctAnswer]}
              </p>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold">Explanation: </span>
                {question.explanation}
              </p>
            </div>
          )}

          {showExplanation && (
            <Button onClick={nextQuestion} className="w-full">
              {currentQuestion < assessmentQuestions.length - 1 ? 'Next Question' : 'View Results'}
            </Button>
          )}
        </CardContent>
      </Card>

      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <p className="text-sm text-muted-foreground">
          Session-only assessment. Your score will reset when you close or refresh the page.
        </p>
      </div>
    </div>
  );
}
