import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Gem } from 'lucide-react';

export default function Calcifications() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-cyan-500 text-white">
          <Gem size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Calcifications</h1>
          <p className="text-muted-foreground">
            Morphologies, pathology correlation, and concordance
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Calcification Types and Pathologic Correlation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Mammographic calcifications are often the first indication of breast lesions,
            particularly DCIS. Understanding the pathologic basis helps with radiologic-pathologic correlation.
          </p>

          <div className="space-y-3">
            <div className="p-3 border-l-4 border-red-500 bg-red-500/5">
              <h5 className="font-semibold mb-1">Linear/Branching (Casting)</h5>
              <p className="text-sm text-muted-foreground mb-2">
                <span className="font-semibold text-foreground">Associated with:</span> High-grade DCIS with comedo necrosis
              </p>
              <p className="text-sm text-muted-foreground">
                Form in necrotic debris within ducts. Linear morphology reflects ductal architecture.
                Highly suspicious finding on mammography.
              </p>
            </div>

            <div className="p-3 border-l-4 border-orange-500 bg-orange-500/5">
              <h5 className="font-semibold mb-1">Pleomorphic/Heterogeneous</h5>
              <p className="text-sm text-muted-foreground mb-2">
                <span className="font-semibold text-foreground">Associated with:</span> DCIS (various grades)
              </p>
              <p className="text-sm text-muted-foreground">
                Irregular shapes and sizes. Form in secretions or necrotic material.
                Suspicious for malignancy.
              </p>
            </div>

            <div className="p-3 border-l-4 border-blue-500 bg-blue-500/5">
              <h5 className="font-semibold mb-1">Punctate/Amorphous</h5>
              <p className="text-sm text-muted-foreground mb-2">
                <span className="font-semibold text-foreground">Associated with:</span> Various lesions (benign to malignant)
              </p>
              <p className="text-sm text-muted-foreground">
                Small, round calcifications. Can be seen in fibrocystic changes, hyperplasia,
                columnar cell lesions, or low-grade DCIS.
              </p>
            </div>

            <div className="p-3 border-l-4 border-green-500 bg-green-500/5">
              <h5 className="font-semibold mb-1">Laminated (Psammomatous)</h5>
              <p className="text-sm text-muted-foreground mb-2">
                <span className="font-semibold text-foreground">Associated with:</span> Papillary lesions, sclerosing adenosis
              </p>
              <p className="text-sm text-muted-foreground">
                Concentric rings, often in papillomas. Generally benign pattern but requires
                histologic correlation.
              </p>
            </div>

            <div className="p-3 border-l-4 border-purple-500 bg-purple-500/5">
              <h5 className="font-semibold mb-1">Coarse/Dystrophic</h5>
              <p className="text-sm text-muted-foreground mb-2">
                <span className="font-semibold text-foreground">Associated with:</span> Fat necrosis, fibroadenoma, aging
              </p>
              <p className="text-sm text-muted-foreground">
                Large, irregular calcifications. Generally benign. Form in degenerating tissue
                or stromal alterations.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Radiologic-Pathologic Concordance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Establishing concordance between imaging findings and pathology is essential
            for quality assurance and appropriate patient management.
          </p>

          <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
            <h5 className="font-semibold mb-2">Concordant Cases</h5>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Mammographic calcifications identified in pathology specimen</li>
              <li>• Histologic diagnosis explains the imaging finding</li>
              <li>• Distribution and morphology match</li>
              <li>• Example: Linear calcifications on mammogram → DCIS with necrosis</li>
            </ul>
          </div>

          <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
            <h5 className="font-semibold mb-2">Discordant Cases</h5>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Suspicious imaging but benign pathology (may need re-excision)</li>
              <li>• Calcifications not identified in specimen (targeting issue)</li>
              <li>• Histologic diagnosis doesn't explain imaging</li>
              <li>• Requires multidisciplinary discussion and possible additional sampling</li>
            </ul>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-2">Radiography of Specimens</h5>
            <p className="text-sm text-muted-foreground">
              Core biopsies and lumpectomy specimens are often radiographed to confirm
              calcifications were sampled. Pathologist should correlate specimen radiograph
              with microscopic findings.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Histologic Appearance of Calcifications</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Calcium appears basophilic (blue-purple) on H&E staining. Recognition of
            calcium location helps determine the underlying process.
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-1">Intraluminal</h5>
              <p className="text-sm text-muted-foreground">
                Within duct/acinar lumens. Seen in secretions or necrotic material.
                Associated with DCIS, columnar cell lesions.
              </p>
            </div>

            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-1">Stromal</h5>
              <p className="text-sm text-muted-foreground">
                In breast stroma. Seen in sclerosing adenosis, fat necrosis, fibroadenoma.
                Often benign etiology.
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
              <span className="text-cyan-500 font-bold">✓</span>
              <span>Linear/branching calcifications highly suspicious for high-grade DCIS</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-500 font-bold">✓</span>
              <span>Radiologic-pathologic concordance is mandatory</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-500 font-bold">✓</span>
              <span>Specimen radiography confirms adequate sampling</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-500 font-bold">✓</span>
              <span>Discordant cases require multidisciplinary review</span>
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
