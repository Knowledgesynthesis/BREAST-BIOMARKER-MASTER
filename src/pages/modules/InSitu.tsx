import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Hexagon } from 'lucide-react';

export default function InSitu() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-orange-500 text-white">
          <Hexagon size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">In Situ Carcinoma</h1>
          <p className="text-muted-foreground">
            DCIS patterns, grading, and LCIS revisited
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Ductal Carcinoma In Situ (DCIS)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Malignant epithelial proliferation confined within ducts by an intact myoepithelial layer
            and basement membrane. No invasion into surrounding stroma.
          </p>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-2">Key Defining Features</h5>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Malignant cells confined to ductal structures</li>
              <li>Preserved myoepithelial layer (p63, SMM positive at periphery)</li>
              <li>Intact basement membrane</li>
              <li>No stromal invasion</li>
              <li>E-cadherin typically positive (ductal phenotype)</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>DCIS Architectural Patterns</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 border-l-4 border-orange-400 bg-orange-500/5">
              <h5 className="font-semibold mb-2">Cribriform</h5>
              <p className="text-sm text-muted-foreground">
                Punched-out, round, evenly spaced lumina. Rigid bridges between spaces.
                Most common pattern. Can be low or intermediate grade.
              </p>
            </div>

            <div className="p-3 border-l-4 border-orange-500 bg-orange-500/5">
              <h5 className="font-semibold mb-2">Solid</h5>
              <p className="text-sm text-muted-foreground">
                Complete filling of duct lumen with no secondary spaces. Often high grade.
                May have central necrosis (comedo-type).
              </p>
            </div>

            <div className="p-3 border-l-4 border-orange-600 bg-orange-500/5">
              <h5 className="font-semibold mb-2">Papillary</h5>
              <p className="text-sm text-muted-foreground">
                Finger-like projections without true fibrovascular cores. Cellular stalks
                projecting into lumen. Usually low grade.
              </p>
            </div>

            <div className="p-3 border-l-4 border-orange-700 bg-orange-500/5">
              <h5 className="font-semibold mb-2">Micropapillary</h5>
              <p className="text-sm text-muted-foreground">
                Small papillary tufts without fibrovascular cores. Bulbous projections into
                lumen. Often intermediate to high grade.
              </p>
            </div>

            <div className="p-3 border-l-4 border-orange-800 bg-orange-500/5">
              <h5 className="font-semibold mb-2">Comedo</h5>
              <p className="text-sm text-muted-foreground">
                High-grade DCIS with central necrosis. Necrotic debris extruded on sectioning
                ("toothpaste-like"). High nuclear grade.
              </p>
            </div>

            <div className="p-3 border-l-4 border-orange-900 bg-orange-500/5">
              <h5 className="font-semibold mb-2">Flat/Clinging</h5>
              <p className="text-sm text-muted-foreground">
                Thin layer of malignant cells lining duct. Can be subtle. Often low grade.
                Important not to miss!
              </p>
            </div>
          </div>

          <p className="text-sm italic text-muted-foreground">
            Note: Multiple patterns commonly coexist in the same case.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Nuclear Grade in DCIS</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="space-y-3">
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <h5 className="font-semibold mb-2">Low Grade (Grade 1)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Monotonous, uniform nuclei</li>
                <li>1-2x red blood cell size</li>
                <li>Minimal pleomorphism</li>
                <li>Inconspicuous nucleoli</li>
                <li>Diffuse chromatin</li>
              </ul>
            </div>

            <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
              <h5 className="font-semibold mb-2">Intermediate Grade (Grade 2)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Moderate nuclear pleomorphism</li>
                <li>2-3x red blood cell size</li>
                <li>Vesicular chromatin</li>
                <li>Nucleoli may be visible</li>
                <li>Falls between low and high grade</li>
              </ul>
            </div>

            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <h5 className="font-semibold mb-2">High Grade (Grade 3)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Marked pleomorphism</li>
                <li>&gt;3x red blood cell size</li>
                <li>Vesicular or irregular chromatin</li>
                <li>Prominent nucleoli common</li>
                <li>Often with necrosis</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Necrosis in DCIS</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-2">Comedo-type Necrosis</h5>
              <p className="text-sm text-muted-foreground">
                Central, confluent necrosis. Associated with high-grade DCIS. Significant
                for prognosis and classification. Extruded as "paste" on sectioning.
              </p>
            </div>

            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-2">Punctate Necrosis</h5>
              <p className="text-sm text-muted-foreground">
                Small foci of necrosis, not confluent. Can occur in lower-grade DCIS.
                Less significant than comedo-type but should be noted.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Calcifications in DCIS</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Microcalcifications are often the mammographic finding that leads to DCIS detection.
          </p>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-2">Patterns and Association</h5>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li><span className="font-semibold text-foreground">Linear/branching:</span> Suspicious for DCIS, especially high-grade</li>
              <li><span className="font-semibold text-foreground">Pleomorphic:</span> Associated with DCIS</li>
              <li><span className="font-semibold text-foreground">Laminated:</span> May be seen in secretory DCIS</li>
              <li><span className="font-semibold text-foreground">Amorphous:</span> Can be seen in necrotic debris</li>
            </ul>
          </div>

          <p className="text-sm text-muted-foreground">
            Correlation between mammographic calcifications and histologic findings is essential
            for diagnostic concordance.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>LCIS Variants (Revisited)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            While covered in the Atypical module, LCIS is an in situ carcinoma worth revisiting
            in context with DCIS.
          </p>

          <div className="space-y-2">
            <div className="p-3 border-l-4 border-purple-500">
              <h5 className="font-semibold mb-1">Classic LCIS</h5>
              <p className="text-sm text-muted-foreground">
                E-cadherin negative, small monotonous cells, complete filling of lobules.
                Traditionally a risk marker, but management evolving.
              </p>
            </div>

            <div className="p-3 border-l-4 border-purple-700">
              <h5 className="font-semibold mb-1">Pleomorphic LCIS</h5>
              <p className="text-sm text-muted-foreground">
                Lobular phenotype (E-cadherin loss) with high-grade features. Central necrosis
                may be present. Managed more like DCIS with excision.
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
              <span className="text-orange-500 font-bold">✓</span>
              <span>DCIS is confined by intact myoepithelial layer - this defines "in situ"</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500 font-bold">✓</span>
              <span>Nuclear grade is more important than architectural pattern for prognosis</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500 font-bold">✓</span>
              <span>Comedo necrosis indicates high-grade DCIS and higher risk</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500 font-bold">✓</span>
              <span>Multiple architectural patterns commonly coexist</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500 font-bold">✓</span>
              <span>DCIS is E-cadherin positive; LCIS is E-cadherin negative</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-orange-500 font-bold">✓</span>
              <span>Margin status is critical for DCIS management</span>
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
