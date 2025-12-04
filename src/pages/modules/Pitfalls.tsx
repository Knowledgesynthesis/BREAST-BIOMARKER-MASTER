import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { ShieldAlert } from 'lucide-react';

export default function Pitfalls() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-rose-500 text-white">
          <ShieldAlert size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Diagnostic Pitfalls</h1>
          <p className="text-muted-foreground">
            Common errors and challenging differential diagnoses
          </p>
        </div>
      </div>

      <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-lg">
        <p className="text-sm font-semibold text-rose-900 dark:text-rose-100">
          Recognition of common pitfalls is essential for accurate diagnosis and avoiding
          overcalls or undercalls that impact patient management.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>ADH vs DCIS: The Perpetual Challenge</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            The most common and consequential pitfall. Distinction is based on extent, not cytology.
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 border-l-4 border-yellow-500 bg-yellow-500/5">
              <h5 className="font-semibold mb-2">ADH Features</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Low-grade cytology</li>
                <li>Cribriform/micropapillary pattern</li>
                <li>Limited extent (&lt;2mm)</li>
                <li>Partial duct involvement acceptable</li>
                <li>≥1% but &lt;100% of spaces</li>
              </ul>
            </div>

            <div className="p-3 border-l-4 border-orange-500 bg-orange-500/5">
              <h5 className="font-semibold mb-2">Low-Grade DCIS Features</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Same low-grade cytology as ADH</li>
                <li>Same architectural patterns</li>
                <li>Extensive (&gt;2mm)</li>
                <li>Complete duct involvement</li>
                <li>Multiple involved spaces</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <h5 className="font-semibold mb-1">Avoiding the Pitfall:</h5>
            <ul className="text-sm space-y-1">
              <li>• Measure the extent carefully</li>
              <li>• Count the number of involved spaces</li>
              <li>• If uncertain, consider "atypical intraductal proliferation" with comment</li>
              <li>• ADH on core biopsy often upgrades to DCIS on excision</li>
              <li>• When in doubt, measure, measure, measure!</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Sclerosing Adenosis vs Invasive Carcinoma</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Sclerosing adenosis can closely mimic invasive carcinoma due to distorted glands
            infiltrating dense stroma.
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <h5 className="font-semibold mb-2 text-green-700 dark:text-green-400">Sclerosing Adenosis</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✓ Lobular architecture at low power</li>
                <li>✓ Myoepithelial layer preserved (p63+)</li>
                <li>✓ Dual cell population</li>
                <li>✓ Basement membrane intact</li>
                <li>✓ Uniform bland nuclei</li>
              </ul>
            </div>

            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <h5 className="font-semibold mb-2 text-red-700 dark:text-red-400">Invasive Carcinoma</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>✗ No lobular architecture</li>
                <li>✗ Myoepithelial layer absent (p63-)</li>
                <li>✗ Single cell layer</li>
                <li>✗ Basement membrane disrupted</li>
                <li>✗ Often higher-grade nuclei</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-1">Key Distinguisher:</h5>
            <p className="text-sm text-muted-foreground">
              Use myoepithelial markers (p63, SMM) when in doubt. Preserved myoepithelial layer
              confirms sclerosing adenosis. Step sections may help by showing lobular architecture.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>LCIS vs DCIS in Lobules</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            DCIS can involve lobules (cancerization of lobules), mimicking LCIS. E-cadherin is key.
          </p>

          <div className="p-3 bg-muted/30 rounded-lg">
            <h5 className="font-semibold mb-2">Distinguishing Features</h5>
            <div className="space-y-2">
              <div className="flex items-start gap-2">
                <span className="font-semibold text-sm min-w-32">LCIS:</span>
                <span className="text-sm text-muted-foreground">
                  E-cadherin NEGATIVE, discohesive cells, small uniform cells, intracytoplasmic lumina
                </span>
              </div>
              <div className="flex items-start gap-2">
                <span className="font-semibold text-sm min-w-32">DCIS in lobules:</span>
                <span className="text-sm text-muted-foreground">
                  E-cadherin POSITIVE, cohesive cells, may have necrosis, polarized nuclei
                </span>
              </div>
            </div>
          </div>

          <p className="text-sm text-muted-foreground mt-2">
            E-cadherin immunostain resolves most cases. DCIS retains expression; LCIS shows loss.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Florid UDH vs Low-Grade DCIS</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Florid usual ductal hyperplasia can fill ducts, mimicking solid DCIS. Cytologic features
            are key.
          </p>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="p-3 border-l-4 border-green-500">
              <h5 className="font-semibold mb-2">UDH Features</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Heterogeneous cell population</li>
                <li>Variable cell sizes</li>
                <li>Irregular slit-like spaces</li>
                <li>Swirling, streaming pattern</li>
                <li>Peripheral slit-like spaces</li>
              </ul>
            </div>

            <div className="p-3 border-l-4 border-orange-500">
              <h5 className="font-semibold mb-2">Low-Grade DCIS Features</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Monotonous cell population</li>
                <li>Uniform cell sizes</li>
                <li>Round punched-out spaces</li>
                <li>Evenly spaced cells</li>
                <li>Rigid geometric patterns</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>HER2 2+ Overinterpretation</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            The most common HER2 pitfall is miscategorizing incomplete membrane staining as 2+.
          </p>

          <div className="space-y-2">
            <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
              <h5 className="font-semibold mb-1">Common Error</h5>
              <p className="text-sm text-muted-foreground">
                Scoring weak, incomplete membrane staining as 2+. This is actually 1+ (negative).
                HER2 2+ requires COMPLETE (circumferential) membrane staining.
              </p>
            </div>

            <div className="p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <h5 className="font-semibold mb-1">Correct Approach</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>• 2+ = weak-moderate COMPLETE membrane in &gt;10% OR strong complete in ≤10%</li>
                <li>• Incomplete staining = 0 or 1+, never 2+</li>
                <li>• Look for "fried egg" appearance in 3+</li>
                <li>• When uncertain between 2+ and 3+, err on side of 2+ (will get FISH)</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Radial Scar vs Tubular Carcinoma</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Both show stellate architecture and well-formed tubules, but radial scar is benign.
          </p>

          <div className="p-3 bg-muted/30 rounded-lg">
            <h5 className="font-semibold mb-2">Key Differences</h5>
            <div className="space-y-2">
              <div>
                <p className="font-semibold text-sm">Radial Scar (Benign):</p>
                <ul className="text-sm text-muted-foreground ml-4 space-y-1">
                  <li>• Central fibroelastotic core</li>
                  <li>• Myoepithelial layer present (p63+)</li>
                  <li>• Two cell layers</li>
                  <li>• Radiating architecture from center</li>
                </ul>
              </div>

              <div>
                <p className="font-semibold text-sm">Tubular Carcinoma (Malignant):</p>
                <ul className="text-sm text-muted-foreground ml-4 space-y-1">
                  <li>• Desmoplastic stroma</li>
                  <li>• No myoepithelial layer (p63-)</li>
                  <li>• Single cell layer with apical snouts</li>
                  <li>• Haphazard infiltration</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Apocrine Change vs Apocrine DCIS</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            Benign apocrine metaplasia can have prominent nucleoli, mimicking malignancy.
          </p>

          <div className="p-3 bg-muted/30 rounded-lg">
            <h5 className="font-semibold mb-2">Distinguishing Features</h5>
            <p className="text-sm mb-2"><span className="font-semibold">Benign apocrine change:</span></p>
            <ul className="text-sm text-muted-foreground ml-4 space-y-1">
              <li>• Abundant granular cytoplasm</li>
              <li>• Prominent nucleoli (can be alarming!)</li>
              <li>• Maintained cell polarity</li>
              <li>• No architectural atypia</li>
              <li>• Low N:C ratio despite nucleoli</li>
            </ul>

            <p className="text-sm mb-2 mt-3"><span className="font-semibold">Apocrine DCIS:</span></p>
            <ul className="text-sm text-muted-foreground ml-4 space-y-1">
              <li>• Similar cytoplasm and nucleoli</li>
              <li>• Loss of polarity</li>
              <li>• Architectural patterns (cribriform, solid)</li>
              <li>• Nuclear pleomorphism beyond just nucleoli</li>
              <li>• May have necrosis</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-primary/5">
        <CardHeader>
          <CardTitle>General Strategies to Avoid Pitfalls</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-rose-500 font-bold">1.</span>
              <span><span className="font-semibold">Low power first:</span> Architecture often provides the answer</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-500 font-bold">2.</span>
              <span><span className="font-semibold">Use immunostains wisely:</span> p63/SMM for myoepithelium, E-cadherin for ductal vs lobular</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-500 font-bold">3.</span>
              <span><span className="font-semibold">Measure carefully:</span> Extent distinguishes ADH from DCIS</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-500 font-bold">4.</span>
              <span><span className="font-semibold">Step sections help:</span> Additional levels can reveal lobular architecture or myoepithelium</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-500 font-bold">5.</span>
              <span><span className="font-semibold">Don't overcall atypia:</span> Prominent nucleoli in apocrine change are benign</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-rose-500 font-bold">6.</span>
              <span><span className="font-semibold">When uncertain:</span> Seek second opinion rather than guessing</span>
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
