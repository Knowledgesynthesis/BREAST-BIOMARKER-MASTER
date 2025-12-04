import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';

export default function Benign() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-green-500 text-white">
          <CheckCircle2 size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Benign Breast Lesions</h1>
          <p className="text-muted-foreground">
            Common non-neoplastic and benign proliferative lesions
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Fibrocystic Changes</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            A spectrum of benign changes in breast tissue, very common in reproductive-age women.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-2">Cysts</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Dilated acini filled with fluid</li>
                <li>Lined by flattened to columnar epithelium</li>
                <li>Apocrine metaplasia common</li>
                <li>Maintained myoepithelial layer</li>
              </ul>
            </div>

            <div className="p-3 border rounded-lg">
              <h5 className="font-semibold mb-2">Apocrine Metaplasia</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Eosinophilic granular cytoplasm</li>
                <li>Round nuclei with prominent nucleoli</li>
                <li>Apical snouts may be present</li>
                <li>Benign appearance despite atypia-like nucleoli</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Fibroadenoma</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Most common benign breast tumor, typically in young women. Biphasic tumor with epithelial and stromal components.
          </p>

          <div className="space-y-3">
            <div className="p-3 bg-muted/30 rounded-lg">
              <h5 className="font-semibold mb-2">Pericanalicular Pattern</h5>
              <p className="text-sm text-muted-foreground">
                Stromal proliferation compresses ducts from the outside. Ducts maintain round to oval shapes.
                Loose cellular stroma surrounds glands.
              </p>
            </div>

            <div className="p-3 bg-muted/30 rounded-lg">
              <h5 className="font-semibold mb-2">Intracanalicular Pattern</h5>
              <p className="text-sm text-muted-foreground">
                Stromal proliferation compresses ducts into elongated, slit-like spaces. More prominent
                stromal component. Both patterns can coexist.
              </p>
            </div>
          </div>

          <div className="mt-3">
            <h5 className="font-semibold mb-2">Key Features:</h5>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Well-circumscribed lesion</li>
              <li>Benign epithelium with preserved myoepithelial layer</li>
              <li>Stromal proliferation (hallmark feature)</li>
              <li>May have calcifications</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sclerosing Adenosis</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Benign proliferative lesion with increased number of acini in a lobular configuration,
            associated with stromal sclerosis. Can mimic invasive carcinoma.
          </p>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-2">Diagnostic Clues:</h5>
            <ul className="list-disc list-inside text-sm space-y-1">
              <li>Maintains lobular architecture at low power</li>
              <li>Myoepithelial layer preserved (p63/SMM positive)</li>
              <li>Basement membrane intact (Type IV collagen, laminin)</li>
              <li>Compressed, distorted glands but no true invasion</li>
              <li>Often contains calcifications</li>
            </ul>
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <p className="text-sm font-medium">
              Pitfall: Can be mistaken for invasive carcinoma due to irregular gland distribution
              and stromal sclerosis. Myoepithelial markers are key!
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Radial Scar / Complex Sclerosing Lesion</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Benign sclerosing lesion characterized by central fibrosis with radiating ducts and lobules.
            Important mimic of invasive carcinoma both clinically and microscopically.
          </p>

          <div className="space-y-2">
            <h5 className="font-semibold">Architectural Features:</h5>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Central dense fibroelastotic core</li>
              <li>Radiating ducts creating "stellate" pattern</li>
              <li>Entrapped glands at periphery</li>
              <li>Maintained myoepithelial layer (confirms benign nature)</li>
              <li>May be associated with other proliferative lesions</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Usual Ductal Hyperplasia (UDH)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Benign epithelial proliferation within ducts. Important to distinguish from atypical ductal hyperplasia (ADH).
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-3 border-l-4 border-green-500">
              <h5 className="font-semibold mb-2 text-green-700 dark:text-green-400">UDH Features</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Heterogeneous cell population</li>
                <li>Variable cell sizes and shapes</li>
                <li>Irregular, slit-like spaces</li>
                <li>Streaming spindle cells</li>
                <li>Irregular nuclear overlap</li>
                <li>Maintained cell polarity</li>
              </ul>
            </div>

            <div className="p-3 border-l-4 border-amber-500">
              <h5 className="font-semibold mb-2 text-amber-700 dark:text-amber-400">Contrast with ADH</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>ADH: Monotonous cells</li>
                <li>ADH: Uniform round spaces</li>
                <li>ADH: Cribriform or micropapillary</li>
                <li>ADH: Evenly spaced cells</li>
                <li>ADH: Limited extent (&lt;2mm)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Other Common Benign Lesions</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 border rounded-lg">
            <h5 className="font-semibold mb-1">Papilloma</h5>
            <p className="text-sm text-muted-foreground">
              Benign papillary lesion with fibrovascular cores lined by epithelial and myoepithelial cells.
              Maintains dual cell layer.
            </p>
          </div>

          <div className="p-3 border rounded-lg">
            <h5 className="font-semibold mb-1">Columnar Cell Change/Hyperplasia</h5>
            <p className="text-sm text-muted-foreground">
              Dilated acini lined by columnar epithelium. May have apical snouts and luminal secretions.
              Can be associated with calcifications.
            </p>
          </div>

          <div className="p-3 border rounded-lg">
            <h5 className="font-semibold mb-1">Fibrosis</h5>
            <p className="text-sm text-muted-foreground">
              Dense collagenous stroma, common with aging and involution. May entrap normal ducts
              and lobules, potentially mimicking invasion.
            </p>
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
              <span className="text-green-500 font-bold">✓</span>
              <span>All benign lesions maintain myoepithelial layer and basement membrane</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 font-bold">✓</span>
              <span>Sclerosing lesions can mimic carcinoma - use immunostains when in doubt</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 font-bold">✓</span>
              <span>UDH has heterogeneous cells and irregular spaces, unlike ADH</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-500 font-bold">✓</span>
              <span>Lobular architecture at low power helps identify benign proliferations</span>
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
