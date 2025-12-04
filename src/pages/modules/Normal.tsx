import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Microscope } from 'lucide-react';

export default function Normal() {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-3 rounded-lg bg-blue-500 text-white">
          <Microscope size={32} />
        </div>
        <div>
          <h1 className="text-3xl font-bold">Normal Breast Anatomy & Histology</h1>
          <p className="text-muted-foreground">
            Understanding the foundation of breast pathology
          </p>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Terminal Duct-Lobular Unit (TDLU)</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p>
            The TDLU is the functional unit of the breast and the site of origin for most breast lesions.
          </p>
          <div className="space-y-2">
            <h4 className="font-semibold">Components:</h4>
            <ul className="list-disc list-inside space-y-1 text-muted-foreground">
              <li><span className="font-medium text-foreground">Terminal duct:</span> Larger caliber duct leading to acini</li>
              <li><span className="font-medium text-foreground">Lobules:</span> Clusters of acini (grape-like structures)</li>
              <li><span className="font-medium text-foreground">Acini:</span> Milk-producing glands lined by epithelial cells</li>
              <li><span className="font-medium text-foreground">Intralobular stroma:</span> Loose, hormone-responsive connective tissue</li>
            </ul>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Cellular Architecture</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2">Two-Cell Layer System</h4>
            <p className="text-sm text-muted-foreground mb-3">
              Normal breast ducts and lobules have a characteristic bilayer structure:
            </p>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="p-4 border rounded-lg">
                <h5 className="font-semibold mb-2">Inner Layer: Epithelial Cells</h5>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>Luminal cells</li>
                  <li>Secrete milk components</li>
                  <li>ER/PR positive (hormone responsive)</li>
                  <li>Express cytokeratin markers</li>
                </ul>
              </div>

              <div className="p-4 border rounded-lg">
                <h5 className="font-semibold mb-2">Outer Layer: Myoepithelial Cells</h5>
                <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                  <li>Contractile cells</li>
                  <li>Between epithelium and basement membrane</li>
                  <li>Express p63, calponin, smooth muscle myosin (SMM)</li>
                  <li>CRITICAL: Lost in invasive carcinoma</li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Immunohistochemistry Markers (Conceptual)</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="p-3 border-l-4 border-blue-500 bg-blue-500/5">
              <h5 className="font-semibold mb-1">p63</h5>
              <p className="text-sm text-muted-foreground">
                Nuclear staining of myoepithelial cells. Preserved in benign and in situ lesions, lost in invasion.
              </p>
            </div>

            <div className="p-3 border-l-4 border-blue-500 bg-blue-500/5">
              <h5 className="font-semibold mb-1">Smooth Muscle Myosin (SMM)</h5>
              <p className="text-sm text-muted-foreground">
                Cytoplasmic staining of myoepithelial cells. Helps distinguish in situ from invasive lesions.
              </p>
            </div>

            <div className="p-3 border-l-4 border-blue-500 bg-blue-500/5">
              <h5 className="font-semibold mb-1">Cytokeratins (CK)</h5>
              <p className="text-sm text-muted-foreground">
                CK7, CK8/18 mark luminal epithelial cells. CK5/6, CK14 mark myoepithelial and basal cells.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Stromal Components</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div>
            <h5 className="font-semibold">Intralobular Stroma</h5>
            <p className="text-sm text-muted-foreground">
              Loose, hormone-responsive connective tissue surrounding acini within lobules.
              Rich in fibroblasts and responsive to hormonal changes.
            </p>
          </div>

          <div>
            <h5 className="font-semibold">Interlobular Stroma</h5>
            <p className="text-sm text-muted-foreground">
              Dense fibrous tissue between lobules. Contains blood vessels, lymphatics, and nerves.
              Less hormone-responsive than intralobular stroma.
            </p>
          </div>

          <div>
            <h5 className="font-semibold">Adipose Tissue</h5>
            <p className="text-sm text-muted-foreground">
              Predominant component in adult breast. Increases with age and after menopause.
            </p>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Key Concepts for Pattern Recognition</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm">
                <span className="font-semibold">Bilayer preservation</span> indicates benign or in situ process
              </p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm">
                <span className="font-semibold">Loss of myoepithelial layer</span> is hallmark of invasion
              </p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm">
                <span className="font-semibold">Normal lobules</span> are small with minimal cytoplasm in acinar cells
              </p>
            </div>
            <div className="flex items-start gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
              <p className="text-sm">
                <span className="font-semibold">Ductal vs lobular architecture</span> is fundamental to classification
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
        <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
          Note: All descriptions are educational and conceptual. Actual histologic interpretation requires
          microscopic examination and clinical correlation under expert supervision.
        </p>
      </div>
    </div>
  );
}
