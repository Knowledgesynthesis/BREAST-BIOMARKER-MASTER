import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { FlaskConical } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function Biomarkers() {
  const [her2Example, setHer2Example] = useState<string>('');

  const checkHer2Answer = (score: string) => {
    setHer2Example(score);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-purple-500 text-white">
          <FlaskConical size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Biomarkers</h1>
          <p className="text-muted-foreground">
            ER/PR, HER2 scoring, E-cadherin, and Ki-67 interpretation
          </p>
        </div>
      </div>

      <div className="p-4 bg-purple-500/10 border border-purple-500/20 rounded-lg">
        <p className="text-sm font-semibold text-purple-900 dark:text-purple-100">
          Biomarkers are essential for classification, prognosis, and guiding treatment decisions.
          This module covers interpretive principles for pathologists.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Estrogen Receptor (ER) & Progesterone Receptor (PR)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Nuclear hormone receptors expressed by breast epithelium. ER/PR status is critical
            for determining hormone therapy eligibility.
          </p>

          <div className="p-3 bg-muted/30 rounded-lg">
            <h5 className="font-semibold mb-2">Interpretation Criteria (ASCO/CAP)</h5>
            <div className="space-y-2">
              <div className="p-2 bg-green-500/10 border border-green-500/30 rounded">
                <p className="text-sm font-semibold">Positive: ≥1% nuclear staining</p>
                <p className="text-sm text-muted-foreground">
                  Any proportion of tumor cells with nuclear staining, even as low as 1%
                </p>
              </div>

              <div className="p-2 bg-red-500/10 border border-red-500/30 rounded">
                <p className="text-sm font-semibold">Negative: &lt;1% nuclear staining</p>
                <p className="text-sm text-muted-foreground">
                  No staining or staining in &lt;1% of tumor nuclei
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <h5 className="font-semibold">Reporting Components:</h5>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li><span className="font-semibold text-foreground">Percentage:</span> % of tumor cells with nuclear staining</li>
              <li><span className="font-semibold text-foreground">Intensity:</span> Weak, moderate, or strong (compared to normal epithelium)</li>
              <li><span className="font-semibold text-foreground">Allred Score:</span> Optional (Proportion score 0-5 + Intensity score 0-3)</li>
            </ul>
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <h5 className="font-semibold mb-1">Common Pitfalls:</h5>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Internal control necessary (normal epithelium, stromal cells)</li>
              <li>• Score invasive component, not in situ component</li>
              <li>• Cytoplasmic staining is non-specific</li>
              <li>• PR may be negative in ER+ tumors (10-15%)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>HER2 (Human Epidermal Growth Factor Receptor 2)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Transmembrane receptor tyrosine kinase. HER2 positivity predicts response to
            targeted therapy (trastuzumab/pertuzumab). Scored by IHC (0/1+/2+/3+).
          </p>

          <div className="space-y-3">
            <div className="p-3 bg-red-500/10 border-l-4 border-red-500">
              <h5 className="font-semibold mb-2">HER2 0 (Negative)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>No staining observed</li>
                <li>OR incomplete membrane staining in ≤10% of cells</li>
                <li>Faint/barely perceptible staining allowed if &lt;10%</li>
                <li><span className="font-semibold text-foreground">Interpretation: Negative</span></li>
              </ul>
            </div>

            <div className="p-3 bg-orange-500/10 border-l-4 border-orange-500">
              <h5 className="font-semibold mb-2">HER2 1+ (Negative)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Incomplete membrane staining</li>
                <li>Faint/barely perceptible in &gt;10% of cells</li>
                <li>Staining only in part of membrane</li>
                <li><span className="font-semibold text-foreground">Interpretation: Negative</span></li>
              </ul>
            </div>

            <div className="p-3 bg-yellow-500/10 border-l-4 border-yellow-500">
              <h5 className="font-semibold mb-2">HER2 2+ (Equivocal)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Weak to moderate COMPLETE membrane staining in &gt;10% of cells</li>
                <li>OR strong COMPLETE membrane staining in ≤10% of cells</li>
                <li><span className="font-semibold text-foreground">Interpretation: Equivocal - requires ISH/FISH</span></li>
              </ul>
            </div>

            <div className="p-3 bg-green-500/10 border-l-4 border-green-500">
              <h5 className="font-semibold mb-2">HER2 3+ (Positive)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Strong COMPLETE (circumferential) membrane staining</li>
                <li>In &gt;10% of tumor cells</li>
                <li>Thick, continuous rim ("fried egg" appearance)</li>
                <li><span className="font-semibold text-foreground">Interpretation: Positive</span></li>
              </ul>
            </div>
          </div>

          <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-2">Interactive Practice</h5>
            <p className="text-sm mb-3">
              Scenario: Tumor shows strong, complete, circumferential membrane staining in 40% of tumor cells.
            </p>
            <div className="flex flex-wrap gap-2 mb-3">
              <Button size="sm" variant={her2Example === '0' ? 'default' : 'outline'} onClick={() => checkHer2Answer('0')}>
                Score 0
              </Button>
              <Button size="sm" variant={her2Example === '1+' ? 'default' : 'outline'} onClick={() => checkHer2Answer('1+')}>
                Score 1+
              </Button>
              <Button size="sm" variant={her2Example === '2+' ? 'default' : 'outline'} onClick={() => checkHer2Answer('2+')}>
                Score 2+
              </Button>
              <Button size="sm" variant={her2Example === '3+' ? 'default' : 'outline'} onClick={() => checkHer2Answer('3+')}>
                Score 3+
              </Button>
            </div>
            {her2Example === '3+' && (
              <div className="p-2 bg-green-500/20 border border-green-500/40 rounded text-sm">
                ✓ Correct! Strong complete membrane staining in &gt;10% = HER2 3+ (Positive)
              </div>
            )}
            {her2Example && her2Example !== '3+' && (
              <div className="p-2 bg-red-500/20 border border-red-500/40 rounded text-sm">
                ✗ Review: Strong COMPLETE membrane staining in &gt;10% of cells = 3+
              </div>
            )}
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <h5 className="font-semibold mb-1">Critical Points:</h5>
            <ul className="text-sm space-y-1">
              <li>• Completeness of membrane staining is key for 2+ vs 3+</li>
              <li>• &gt;10% threshold applies to all scores</li>
              <li>• HER2 2+ requires reflex FISH/ISH testing</li>
              <li>• Score invasive component only</li>
              <li>• HER2-low (0 or 1+) is emerging category for new therapies</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>E-cadherin</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Cell adhesion molecule essential for distinguishing lobular from ductal lesions.
            Loss of E-cadherin is hallmark of lobular neoplasia.
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <h5 className="font-semibold mb-2">Normal/Ductal Pattern</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Strong membranous expression</li>
                <li>Intact cell-cell adhesion</li>
                <li>Normal epithelium, UDH, ADH, DCIS, IDC</li>
              </ul>
            </div>

            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <h5 className="font-semibold mb-2">Lobular Pattern</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Complete loss of expression</li>
                <li>Loss of cell cohesion</li>
                <li>ALH, LCIS, ILC</li>
              </ul>
            </div>
          </div>

          <p className="text-sm text-muted-foreground">
            Note: Rare cases may show aberrant expression. Consider morphology and p120 catenin if equivocal.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Ki-67 Proliferation Index</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Nuclear protein expressed in proliferating cells (G1, S, G2, M phases).
            Provides prognostic information and helps guide treatment decisions.
          </p>

          <div className="p-3 bg-muted/30 rounded-lg">
            <h5 className="font-semibold mb-2">Interpretation</h5>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>Reported as percentage of tumor nuclei with positive staining</li>
              <li>Score invasive component in most proliferative areas</li>
              <li>Low (&lt;10-20%), Intermediate (20-30%), High (&gt;30%) - cutoffs vary</li>
              <li>Higher Ki-67 generally associated with worse prognosis</li>
              <li>Used with other factors for molecular subtype approximation</li>
            </ul>
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <p className="text-sm">
              Note: Ki-67 cutoffs are not standardized. Clinical context and integration
              with ER/PR/HER2 status is important. Not used in isolation for decisions.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Molecular Subtype Approximation (Conceptual)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            IHC surrogates approximate intrinsic molecular subtypes. These are conceptual
            categories, not for clinical use without proper validation.
          </p>

          <div className="space-y-2">
            <div className="p-3 border-l-4 border-pink-500 bg-pink-500/5">
              <h5 className="font-semibold">Luminal A-like</h5>
              <p className="text-sm text-muted-foreground">ER+, PR high, HER2-, Ki-67 low</p>
            </div>

            <div className="p-3 border-l-4 border-pink-600 bg-pink-500/5">
              <h5 className="font-semibold">Luminal B-like (HER2-)</h5>
              <p className="text-sm text-muted-foreground">ER+, PR low or negative, HER2-, Ki-67 high</p>
            </div>

            <div className="p-3 border-l-4 border-pink-700 bg-pink-500/5">
              <h5 className="font-semibold">Luminal B-like (HER2+)</h5>
              <p className="text-sm text-muted-foreground">ER+, any PR, HER2+, any Ki-67</p>
            </div>

            <div className="p-3 border-l-4 border-purple-500 bg-purple-500/5">
              <h5 className="font-semibold">HER2-enriched</h5>
              <p className="text-sm text-muted-foreground">ER-, PR-, HER2+</p>
            </div>

            <div className="p-3 border-l-4 border-gray-600 bg-gray-500/5">
              <h5 className="font-semibold">Triple-Negative (Basal-like)</h5>
              <p className="text-sm text-muted-foreground">ER-, PR-, HER2-</p>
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
              <span className="text-purple-500 font-bold">✓</span>
              <span>ER/PR: Positive if ≥1% nuclear staining</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold">✓</span>
              <span>HER2: Completeness of membrane staining is critical</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold">✓</span>
              <span>HER2 2+ is equivocal and requires FISH/ISH</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold">✓</span>
              <span>E-cadherin loss defines lobular lesions</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-purple-500 font-bold">✓</span>
              <span>Ki-67 provides prognostic information about proliferation</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
          Educational Note: All content is synthetic and for learning purposes only.
          Not for clinical diagnosis or patient care decisions. This is conceptual biomarker interpretation.
        </p>
      </div>
    </div>
  );
}
