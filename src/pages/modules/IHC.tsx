import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Dna } from 'lucide-react';

export default function IHC() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-pink-500 text-white">
          <Dna size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">IHC & Molecular</h1>
          <p className="text-muted-foreground">
            Immunohistochemistry panels and molecular concepts
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Myoepithelial Markers</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Myoepithelial markers are essential for distinguishing in situ from invasive lesions
            and for identifying sclerosing benign lesions that mimic carcinoma.
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 border-l-4 border-blue-500 bg-blue-500/5">
              <h5 className="font-semibold mb-2">p63</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Nuclear transcription factor</li>
                <li>Highly sensitive and specific</li>
                <li>Present: Benign, DCIS, LCIS</li>
                <li>Absent: Invasive carcinoma</li>
              </ul>
            </div>

            <div className="p-3 border-l-4 border-purple-500 bg-purple-500/5">
              <h5 className="font-semibold mb-2">Smooth Muscle Myosin (SMM)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Cytoplasmic staining</li>
                <li>Highly specific for myoepithelium</li>
                <li>Present in benign/in situ</li>
                <li>Lost in invasion</li>
              </ul>
            </div>

            <div className="p-3 border-l-4 border-green-500 bg-green-500/5">
              <h5 className="font-semibold mb-2">Calponin</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Cytoplasmic marker</li>
                <li>Marks myoepithelial cells</li>
                <li>May also stain myofibroblasts</li>
                <li>Useful in panel with p63/SMM</li>
              </ul>
            </div>

            <div className="p-3 border-l-4 border-indigo-500 bg-indigo-500/5">
              <h5 className="font-semibold mb-2">CK5/6</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Basal/myoepithelial cytokeratin</li>
                <li>Also in basal-like carcinomas</li>
                <li>Less specific than p63/SMM</li>
                <li>Useful in combination</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-1">Clinical Application:</h5>
            <p className="text-sm text-muted-foreground">
              Use when distinguishing sclerosing adenosis from invasive carcinoma, or confirming
              absence of myoepithelial layer in suspected invasion. Typically use p63 + one
              cytoplasmic marker (SMM or calponin).
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Standard Biomarker Panel</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            The standard panel for invasive breast carcinoma includes ER, PR, HER2, and often Ki-67.
            These markers guide classification and treatment.
          </p>

          <div className="p-3 bg-muted/30 rounded-lg">
            <h5 className="font-semibold mb-2">Required Markers (Per CAP)</h5>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="text-sm font-semibold min-w-16">ER:</span>
                <span className="text-sm text-muted-foreground">Report % positive nuclei and intensity</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-sm font-semibold min-w-16">PR:</span>
                <span className="text-sm text-muted-foreground">Report % positive nuclei and intensity</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-sm font-semibold min-w-16">HER2:</span>
                <span className="text-sm text-muted-foreground">Score 0/1+/2+/3+, with FISH if 2+</span>
              </div>
              <div className="flex items-start gap-2">
                <span className="text-sm font-semibold min-w-16">Ki-67:</span>
                <span className="text-sm text-muted-foreground">Optional but commonly reported as %</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Ductal vs Lobular Differentiation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            When morphology is equivocal, immunohistochemistry can help distinguish ductal from
            lobular phenotype.
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <h5 className="font-semibold mb-2">Ductal Phenotype</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>E-cadherin: Positive (membranous)</li>
                <li>p120 catenin: Membranous</li>
                <li>Cohesive growth pattern</li>
                <li>Examples: IDC, DCIS, ADH, UDH</li>
              </ul>
            </div>

            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <h5 className="font-semibold mb-2">Lobular Phenotype</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>E-cadherin: Negative/loss</li>
                <li>p120 catenin: Cytoplasmic</li>
                <li>Discohesive cells</li>
                <li>Examples: ILC, LCIS, ALH</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Molecular Concepts (High-Level)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            While gene expression profiling is beyond routine IHC, pathologists should understand
            basic molecular concepts relevant to breast cancer classification.
          </p>

          <div className="space-y-2">
            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-1">PIK3CA Mutations</h5>
              <p className="text-sm text-muted-foreground">
                Common in ER+ breast cancers. PI3K pathway activation. May predict response
                to PI3K inhibitors (conceptual, not routine testing).
              </p>
            </div>

            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-1">TP53 Mutations</h5>
              <p className="text-sm text-muted-foreground">
                Associated with high-grade, triple-negative, and HER2+ cancers. Tumor suppressor
                gene. Abnormal p53 IHC pattern may reflect mutation.
              </p>
            </div>

            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-1">BRCA1/2 Germline Mutations</h5>
              <p className="text-sm text-muted-foreground">
                Hereditary breast cancer. BRCA1 often triple-negative with medullary features.
                BRCA2 more variable. Genetic testing, not IHC.
              </p>
            </div>

            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-1">Gene Expression Assays</h5>
              <p className="text-sm text-muted-foreground">
                Oncotype DX, MammaPrint, etc. Predict recurrence risk and guide chemotherapy
                decisions. Performed on selected cases, not routine pathology.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Troubleshooting IHC</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <h5 className="font-semibold mb-1">Weak/Equivocal ER Staining</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Check internal controls (normal epithelium)</li>
                <li>• Consider repeat staining if controls fail</li>
                <li>• 1-10% positive still qualifies as ER+</li>
                <li>• Document intensity and pattern</li>
              </ul>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <h5 className="font-semibold mb-1">HER2 2+ Interpretation</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Completeness of membrane staining is key</li>
                <li>• Must have weak-moderate COMPLETE staining in &gt;10%</li>
                <li>• OR strong complete in ≤10%</li>
                <li>• Always reflex to FISH/ISH</li>
              </ul>
            </div>

            <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
              <h5 className="font-semibold mb-1">Heterogeneous Staining</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• ER/PR heterogeneity is common - report as positive if ≥1%</li>
                <li>• HER2 heterogeneity - score dominant pattern, consider FISH</li>
                <li>• Document heterogeneity in comment if significant</li>
              </ul>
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
              <span className="text-pink-500 font-bold">✓</span>
              <span>Myoepithelial markers (p63, SMM) distinguish in situ from invasive</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-500 font-bold">✓</span>
              <span>E-cadherin loss defines lobular phenotype</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-500 font-bold">✓</span>
              <span>Standard panel: ER, PR, HER2, (Ki-67)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-500 font-bold">✓</span>
              <span>Always check internal controls for quality assurance</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pink-500 font-bold">✓</span>
              <span>Molecular testing is adjunct to, not replacement for, morphology</span>
            </li>
          </ul>
        </CardContent>
      </Card>

      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
          Educational Note: All content is synthetic and for learning purposes only.
        </p>
      </div>
    </div>
  );
}
