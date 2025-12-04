import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Octagon } from 'lucide-react';

export default function Invasive() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-red-500 text-white">
          <Octagon size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Invasive Carcinomas</h1>
          <p className="text-muted-foreground">
            Ductal, lobular, and special-type invasive carcinomas
          </p>
        </div>
      </div>

      <Card className="border-red-500/30">
        <CardHeader>
          <CardTitle>Defining Invasion</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Invasion is characterized by malignant epithelial cells penetrating through the
            basement membrane into the surrounding stroma.
          </p>

          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
            <h5 className="font-semibold mb-2">Key Features of Invasion</h5>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Loss of myoepithelial layer (p63, SMM negative around invasive nests)</li>
              <li>Disruption of basement membrane</li>
              <li>Infiltration into adjacent stroma</li>
              <li>Desmoplastic stromal response (often present)</li>
              <li>Irregular, jagged infiltrative borders</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invasive Ductal Carcinoma (NST - No Special Type)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Most common type of invasive breast carcinoma (70-80%). Diagnosis of exclusion when
            no special features are present. Graded using Nottingham system.
          </p>

          <div className="p-3 bg-muted/30 rounded-lg">
            <h5 className="font-semibold mb-2">Nottingham Grading (1-3 points each category)</h5>
            <div className="space-y-3 mt-2">
              <div>
                <p className="font-semibold text-sm">1. Tubule Formation</p>
                <ul className="text-sm text-muted-foreground ml-4">
                  <li>1 point: &gt;75% of tumor forms tubules</li>
                  <li>2 points: 10-75% tubule formation</li>
                  <li>3 points: &lt;10% tubule formation</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-sm">2. Nuclear Pleomorphism</p>
                <ul className="text-sm text-muted-foreground ml-4">
                  <li>1 point: Small, uniform nuclei</li>
                  <li>2 points: Moderate variation</li>
                  <li>3 points: Marked variation, prominent nucleoli</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-sm">3. Mitotic Count</p>
                <ul className="text-sm text-muted-foreground ml-4">
                  <li>Score depends on mitoses per 10 high-power fields</li>
                  <li>Specific cutoffs vary by microscope field size</li>
                  <li>1 point: Low, 2 points: Moderate, 3 points: High</li>
                </ul>
              </div>
            </div>

            <div className="mt-3 p-2 bg-background border rounded">
              <p className="text-sm font-semibold">Total Score → Grade:</p>
              <ul className="text-sm text-muted-foreground">
                <li>3-5 points = Grade 1 (well differentiated)</li>
                <li>6-7 points = Grade 2 (moderately differentiated)</li>
                <li>8-9 points = Grade 3 (poorly differentiated)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Invasive Lobular Carcinoma (ILC)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Second most common type (10-15%). Characterized by loss of E-cadherin and distinctive
            growth patterns.
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 border-l-4 border-purple-500 bg-purple-500/5">
              <h5 className="font-semibold mb-2">Classic Pattern</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Single-file linear strands</li>
                <li>Small uniform cells</li>
                <li>Dyscohesive cells</li>
                <li>Targetoid pattern around ducts</li>
                <li>Minimal desmoplasia</li>
              </ul>
            </div>

            <div className="p-3 border-l-4 border-purple-700 bg-purple-500/5">
              <h5 className="font-semibold mb-2">Immunoprofile</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>E-cadherin: NEGATIVE (key!)</li>
                <li>p120 catenin: Cytoplasmic</li>
                <li>ER: Usually positive</li>
                <li>HER2: Usually negative</li>
                <li>Low proliferation (low Ki-67)</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <p className="text-sm font-semibold mb-1">Clinical Challenge:</p>
            <p className="text-sm text-muted-foreground">
              ILC can be subtle and infiltrative, often larger than clinically apparent.
              May be mammographically occult. Multifocality and bilaterality more common than IDC.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Special-Type Carcinomas</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid gap-3">
            <div className="p-3 border-l-4 border-green-500">
              <h5 className="font-semibold mb-1">Tubular Carcinoma</h5>
              <p className="text-sm text-muted-foreground">
                Well-formed tubules (&gt;90%). Single cell layer. Apical snouts. Excellent prognosis.
                Grade 1. Often ER/PR+, HER2-. Can mimic sclerosing adenosis.
              </p>
            </div>

            <div className="p-3 border-l-4 border-blue-500">
              <h5 className="font-semibold mb-1">Mucinous (Colloid) Carcinoma</h5>
              <p className="text-sm text-muted-foreground">
                Clusters of tumor cells in abundant extracellular mucin (&gt;90% for pure type).
                Usually low grade. Excellent prognosis. ER/PR+, HER2-. Gelatinous on gross exam.
              </p>
            </div>

            <div className="p-3 border-l-4 border-yellow-500">
              <h5 className="font-semibold mb-1">Micropapillary Carcinoma</h5>
              <p className="text-sm text-muted-foreground">
                Inside-out growth pattern. Morules in clear spaces (pseudo-lacunar).
                High lymphovascular invasion. Often ER+, may be HER2+. Aggressive behavior.
              </p>
            </div>

            <div className="p-3 border-l-4 border-indigo-500">
              <h5 className="font-semibold mb-1">Medullary-like Carcinoma</h5>
              <p className="text-sm text-muted-foreground">
                Syncytial growth, pushing borders, lymphoid infiltrate, high grade nuclei.
                Often triple-negative. Better prognosis than grade-matched NST.
              </p>
            </div>

            <div className="p-3 border-l-4 border-red-500">
              <h5 className="font-semibold mb-1">Metaplastic Carcinoma</h5>
              <p className="text-sm text-muted-foreground">
                Mixed epithelial and mesenchymal differentiation. Squamous, spindle cell, or
                heterologous elements. Usually triple-negative. Aggressive, poor prognosis.
              </p>
            </div>

            <div className="p-3 border-l-4 border-pink-500">
              <h5 className="font-semibold mb-1">Papillary Carcinoma</h5>
              <p className="text-sm text-muted-foreground">
                True fibrovascular cores. Usually low grade. May be invasive or predominantly
                intracystic. Favorable prognosis when encapsulated.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-primary/5">
        <CardHeader>
          <CardTitle>Key Takeaways</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold">✓</span>
              <span>Loss of myoepithelial layer defines invasion</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold">✓</span>
              <span>IDC-NST is graded by Nottingham system (tubules, nuclei, mitoses)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold">✓</span>
              <span>ILC: E-cadherin negative, single-file pattern, often ER+/HER2-</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold">✓</span>
              <span>Special types generally have better prognosis (except metaplastic)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-red-500 font-bold">✓</span>
              <span>Pure special-type (&gt;90%) has better outcome than mixed</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
          Educational Note: All content is synthetic and for learning purposes only.
          Not for clinical diagnosis or patient care decisions.
        </p>
      </div>
    </div>
  );
}
