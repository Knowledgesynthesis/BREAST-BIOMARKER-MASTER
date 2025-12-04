import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Ruler } from 'lucide-react';

export default function Margins() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-indigo-500 text-white">
          <Ruler size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Margins & Gross Examination</h1>
          <p className="text-muted-foreground">
            Lumpectomy orientation, inking, and margin assessment
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Specimen Orientation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Proper orientation is critical for accurate margin assessment and potential
            re-excision guidance. Surgeons use sutures or clips to mark specific surfaces.
          </p>

          <div className="p-3 bg-muted/30 rounded-lg">
            <h5 className="font-semibold mb-2">Common Orientation Systems</h5>
            <div className="space-y-2">
              <p className="text-sm"><span className="font-semibold">Single suture:</span> Short suture = superior, Long suture = lateral</p>
              <p className="text-sm"><span className="font-semibold">Dual suture:</span> One suture for one dimension, two sutures for perpendicular dimension</p>
              <p className="text-sm"><span className="font-semibold">Six surfaces:</span> Superior, Inferior, Medial, Lateral, Anterior, Posterior</p>
            </div>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <p className="text-sm font-semibold mb-1">Documentation is Key:</p>
            <p className="text-sm text-muted-foreground">
              Always document the orientation system used by the surgeon in the pathology report.
              Misorientation can lead to incorrect re-excision or unnecessary surgery.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Margin Inking</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Different colored inks are applied to different margins to allow precise
            localization of any involved margin.
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-2">Standard Color Scheme (Example)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Superior: Blue</li>
                <li>• Inferior: Green</li>
                <li>• Medial: Black</li>
                <li>• Lateral: Red</li>
                <li>• Anterior: Yellow</li>
                <li>• Posterior: Orange</li>
              </ul>
              <p className="text-xs mt-2 italic">Note: Color schemes vary by institution</p>
            </div>

            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-2">Technique</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• Apply before cutting into specimen</li>
                <li>• Allow ink to dry completely</li>
                <li>• Prevents ink run and false positives</li>
                <li>• Document color scheme used</li>
                <li>• Photograph if needed</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Margin Assessment for DCIS</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Adequate margins for DCIS are essential to reduce local recurrence risk.
            Guidelines recommend specific margin widths.
          </p>

          <div className="space-y-2">
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <h5 className="font-semibold mb-1">Negative Margin</h5>
              <p className="text-sm text-muted-foreground">
                DCIS is ≥2mm from inked margin (SSO-ASTRO guideline for DCIS).
                Adequate margin for breast conservation.
              </p>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <h5 className="font-semibold mb-1">Close Margin</h5>
              <p className="text-sm text-muted-foreground">
                DCIS is &lt;2mm but not touching the inked margin. May prompt re-excision
                depending on clinical factors.
              </p>
            </div>

            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <h5 className="font-semibold mb-1">Positive Margin</h5>
              <p className="text-sm text-muted-foreground">
                DCIS touches the inked margin. Re-excision typically recommended.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Margin Assessment for Invasive Carcinoma</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            For invasive carcinoma, "no ink on tumor" is the standard for an adequate margin
            in breast conservation therapy (SSO-ASTRO guideline).
          </p>

          <div className="space-y-2">
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <h5 className="font-semibold mb-1">Negative Margin (No Ink on Tumor)</h5>
              <p className="text-sm text-muted-foreground">
                Invasive carcinoma does not touch the inked margin. Any distance is acceptable
                as long as no ink touches tumor. Adequate for breast conservation.
              </p>
            </div>

            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <h5 className="font-semibold mb-1">Positive Margin (Ink on Tumor)</h5>
              <p className="text-sm text-muted-foreground">
                Invasive carcinoma directly touches the inked margin. Re-excision recommended.
              </p>
            </div>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-2">Reporting Requirements</h5>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• Distance of invasive carcinoma to closest margin</li>
              <li>• Which margin is involved or closest (using orientation)</li>
              <li>• Distance of DCIS to closest margin (if present)</li>
              <li>• Clear statement: "Margins are positive/negative"</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Gross Examination Workflow</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-2">
            <div className="p-2 bg-muted/20 rounded flex items-start gap-2">
              <span className="font-bold text-primary">1.</span>
              <div className="flex-1">
                <p className="text-sm font-semibold">Receive and Orient</p>
                <p className="text-xs text-muted-foreground">Confirm orientation with requisition, identify sutures/clips</p>
              </div>
            </div>

            <div className="p-2 bg-muted/20 rounded flex items-start gap-2">
              <span className="font-bold text-primary">2.</span>
              <div className="flex-1">
                <p className="text-sm font-semibold">Measure and Weigh</p>
                <p className="text-xs text-muted-foreground">Record dimensions in three planes, weight, describe shape</p>
              </div>
            </div>

            <div className="p-2 bg-muted/20 rounded flex items-start gap-2">
              <span className="font-bold text-primary">3.</span>
              <div className="flex-1">
                <p className="text-sm font-semibold">Ink Margins</p>
                <p className="text-xs text-muted-foreground">Apply color-coded inks to oriented surfaces, allow to dry</p>
              </div>
            </div>

            <div className="p-2 bg-muted/20 rounded flex items-start gap-2">
              <span className="font-bold text-primary">4.</span>
              <div className="flex-1">
                <p className="text-sm font-semibold">Serial Section</p>
                <p className="text-xs text-muted-foreground">Bread-loaf at 3-5mm intervals perpendicular to critical margin</p>
              </div>
            </div>

            <div className="p-2 bg-muted/20 rounded flex items-start gap-2">
              <span className="font-bold text-primary">5.</span>
              <div className="flex-1">
                <p className="text-sm font-semibold">Identify and Sample Lesion</p>
                <p className="text-xs text-muted-foreground">Photograph, measure lesion, take representative sections</p>
              </div>
            </div>

            <div className="p-2 bg-muted/20 rounded flex items-start gap-2">
              <span className="font-bold text-primary">6.</span>
              <div className="flex-1">
                <p className="text-sm font-semibold">Sample Margins</p>
                <p className="text-xs text-muted-foreground">Perpendicular sections of closest margins, additional sections as needed</p>
              </div>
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
              <span className="text-indigo-500 font-bold">✓</span>
              <span>Proper orientation and inking are critical for margin assessment</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-500 font-bold">✓</span>
              <span>DCIS margins: ≥2mm recommended</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-500 font-bold">✓</span>
              <span>Invasive carcinoma margins: "No ink on tumor" is adequate</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-500 font-bold">✓</span>
              <span>Report must specify which margin is closest or involved</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-indigo-500 font-bold">✓</span>
              <span>Systematic gross examination prevents sampling errors</span>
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
