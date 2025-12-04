import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

export default function Atypical() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-yellow-500 text-white">
          <AlertTriangle size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Atypical Lesions</h1>
          <p className="text-muted-foreground">
            ADH, ALH, and LCIS - Bridging benign and malignant
          </p>
        </div>
      </div>

      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">
          Critical Concept: Atypical lesions represent a morphologic and risk spectrum between
          benign proliferations and carcinoma in situ. Recognition is essential for appropriate
          clinical management and patient counseling.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Atypical Ductal Hyperplasia (ADH)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            A proliferation with some, but not all, features of low-grade DCIS. The distinction
            is based on both cytologic and architectural criteria, particularly extent.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 border-l-4 border-yellow-500 bg-yellow-500/5">
              <h5 className="font-semibold mb-2">Architectural Features</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Uniform population of cells</li>
                <li>Cribriform or micropapillary pattern</li>
                <li>Round, punched-out spaces (cribriform)</li>
                <li>Rigid bars between spaces</li>
                <li>Limited extent (&lt;2mm or &lt;2 duct spaces)</li>
              </ul>
            </div>

            <div className="p-4 border-l-4 border-yellow-500 bg-yellow-500/5">
              <h5 className="font-semibold mb-2">Cytologic Features</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Monotonous round cells</li>
                <li>Evenly spaced nuclei</li>
                <li>Low-grade nuclear features</li>
                <li>Similar to low-grade DCIS cells</li>
                <li>Intact myoepithelial layer</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-2">ADH vs DCIS: The Critical Distinction</h5>
            <div className="text-sm space-y-2">
              <p><span className="font-semibold">ADH:</span> Limited extent (&lt;2mm) OR incomplete involvement of duct spaces</p>
              <p><span className="font-semibold">Low-grade DCIS:</span> Extensive (&gt;2mm) AND complete involvement of multiple duct spaces</p>
              <p className="text-amber-700 dark:text-amber-400 font-medium mt-2">
                Same cytology and architecture, but size and extent determine the diagnosis!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Atypical Lobular Hyperplasia (ALH)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Lobular neoplasia with partial filling and distention of acini. Part of the
            lobular neoplasia spectrum along with LCIS.
          </p>

          <div className="space-y-3">
            <div className="p-3 bg-muted/30 rounded-lg">
              <h5 className="font-semibold mb-2">Morphologic Features</h5>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li>Uniform, small, round cells (Type A cells)</li>
                <li>Partial filling of acini (&lt;50% distention)</li>
                <li>Loss of cell cohesion (discohesive cells)</li>
                <li>Intracytoplasmic lumina (magenta bodies) may be present</li>
                <li>Dyscohesive cells with small, uniform nuclei</li>
              </ul>
            </div>

            <div className="p-3 bg-muted/30 rounded-lg">
              <h5 className="font-semibold mb-2">Immunohistochemistry</h5>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                <li><span className="font-semibold text-foreground">E-cadherin:</span> Loss of membranous expression (key feature!)</li>
                <li><span className="font-semibold text-foreground">p120 catenin:</span> Cytoplasmic shift</li>
                <li><span className="font-semibold text-foreground">ER:</span> Usually positive</li>
                <li><span className="font-semibold text-foreground">Myoepithelial markers:</span> Preserved layer (in situ lesion)</li>
              </ul>
            </div>
          </div>

          <div className="p-3 bg-blue-500/10 border border-blue-500/20 rounded-lg">
            <h5 className="font-semibold mb-2">ALH vs LCIS Distinction</h5>
            <p className="text-sm">
              <span className="font-semibold">ALH:</span> Partial filling and distention (&lt;50%)<br/>
              <span className="font-semibold">LCIS:</span> Complete filling and marked distention (&gt;50%) of acini
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Lobular Carcinoma In Situ (LCIS)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm">
            Complete filling and distention of lobular units by uniform small cells with loss of cohesion.
            Multiple variants exist with different clinical implications.
          </p>

          <div className="space-y-3">
            <div className="p-4 border-l-4 border-purple-500">
              <h5 className="font-semibold mb-2">Classic LCIS (Type A)</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Small, uniform, round cells</li>
                <li>Complete filling of acini with distention</li>
                <li>Dyscohesive cells</li>
                <li>Intracytoplasmic lumina common</li>
                <li>Low-grade nuclei</li>
                <li>E-cadherin negative</li>
              </ul>
            </div>

            <div className="p-4 border-l-4 border-purple-600">
              <h5 className="font-semibold mb-2">Pleomorphic LCIS</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Larger cells with pleomorphic nuclei</li>
                <li>May have prominent nucleoli</li>
                <li>Apocrine features possible</li>
                <li>Central necrosis may be present</li>
                <li>Still E-cadherin negative</li>
                <li>Higher grade features but lobular phenotype</li>
              </ul>
            </div>

            <div className="p-4 border-l-4 border-purple-700">
              <h5 className="font-semibold mb-2">Florid LCIS</h5>
              <ul className="text-sm text-muted-foreground space-y-1">
                <li>Marked distention of lobules</li>
                <li>Classic Type A cell morphology</li>
                <li>May extend into ducts (pagetoid spread)</li>
                <li>Extensive involvement</li>
                <li>Can mimic DCIS architecturally</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>E-cadherin: The Critical Marker</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <p className="text-sm">
            E-cadherin is a cell adhesion molecule that is critical for distinguishing
            lobular from ductal lesions.
          </p>

          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
              <h5 className="font-semibold mb-2 text-green-700 dark:text-green-400">Ductal Lesions</h5>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">E-cadherin: Positive</span><br/>
                Strong membranous staining<br/>
                Maintained cell-cell adhesion<br/>
                Includes UDH, ADH, DCIS
              </p>
            </div>

            <div className="p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <h5 className="font-semibold mb-2 text-red-700 dark:text-red-400">Lobular Lesions</h5>
              <p className="text-sm text-muted-foreground">
                <span className="font-semibold text-foreground">E-cadherin: Negative/Loss</span><br/>
                No membranous staining<br/>
                Loss of cell cohesion<br/>
                Includes ALH, LCIS, ILC
              </p>
            </div>
          </div>

          <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
            <p className="text-sm font-medium">
              Pitfall: Some lobular lesions may show aberrant/weak E-cadherin staining.
              Consider morphology and additional markers (p120) if equivocal.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Clinical Significance & Risk</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="p-3 border rounded-lg">
            <h5 className="font-semibold mb-2">ADH</h5>
            <p className="text-sm text-muted-foreground">
              Risk marker for subsequent breast carcinoma. Often upgraded to DCIS on excision
              when found on core biopsy. Relative risk 4-5x for developing breast cancer.
            </p>
          </div>

          <div className="p-3 border rounded-lg">
            <h5 className="font-semibold mb-2">ALH/Classic LCIS</h5>
            <p className="text-sm text-muted-foreground">
              Traditionally considered risk markers. Equal risk in both breasts. Relative risk
              8-10x for developing breast cancer. Management evolving.
            </p>
          </div>

          <div className="p-3 border rounded-lg">
            <h5 className="font-semibold mb-2">Pleomorphic LCIS</h5>
            <p className="text-sm text-muted-foreground">
              Often treated more like DCIS due to higher-grade features and potential for local
              recurrence. May require complete excision with margins.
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
              <span className="text-yellow-500 font-bold">!</span>
              <span>ADH vs DCIS is mainly about extent (&lt;2mm vs &gt;2mm), not cytology</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 font-bold">!</span>
              <span>E-cadherin loss defines lobular lesions (ALH, LCIS, ILC)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 font-bold">!</span>
              <span>All atypical lesions maintain myoepithelial layer (in situ)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 font-bold">!</span>
              <span>Pleomorphic LCIS behaves more aggressively than classic LCIS</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-yellow-500 font-bold">!</span>
              <span>Core biopsy ADH often upgrades to DCIS on excision</span>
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
