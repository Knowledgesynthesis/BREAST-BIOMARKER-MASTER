import { Link } from 'react-router-dom';
import { Card, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { modules } from '@/data/modules';
import {
  Microscope, CheckCircle2, AlertTriangle, Hexagon,
  Octagon, FlaskConical, Gem, Ruler, Dna,
  ShieldAlert, FileText, ClipboardCheck
} from 'lucide-react';

const iconMap: Record<string, any> = {
  microscope: Microscope,
  'circle-check': CheckCircle2,
  'alert-triangle': AlertTriangle,
  hexagon: Hexagon,
  octagon: Octagon,
  'flask-conical': FlaskConical,
  gem: Gem,
  ruler: Ruler,
  dna: Dna,
  'shield-alert': ShieldAlert,
  'file-text': FileText,
  'clipboard-check': ClipboardCheck,
};

export default function Home() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Breast & Biomarker Master
        </h1>
        <p className="text-muted-foreground text-lg">
          A comprehensive educational platform for breast pathology and biomarker interpretation
        </p>
        <div className="mt-4 p-4 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-sm font-medium text-amber-900 dark:text-amber-100">
            Educational Use Only: All content is synthetic and conceptual. Not for diagnosis, clinical use, or treatment decisions.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {modules.map((module) => {
          const Icon = iconMap[module.icon];
          return (
            <Link key={module.id} to={module.route}>
              <Card className="h-full hover:shadow-lg transition-shadow cursor-pointer">
                <CardHeader>
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${module.color} text-white`}>
                      <Icon size={24} />
                    </div>
                    <div className="flex-1">
                      <CardTitle className="text-xl mb-2">
                        {module.title}
                      </CardTitle>
                      <CardDescription>
                        {module.description}
                      </CardDescription>
                    </div>
                  </div>
                </CardHeader>
              </Card>
            </Link>
          );
        })}
      </div>

      <div className="mt-8 p-6 border rounded-lg bg-card">
        <h2 className="text-xl font-semibold mb-3">Learning Approach</h2>
        <ol className="list-decimal list-inside space-y-2 text-muted-foreground">
          <li>Start with Normal Anatomy to understand baseline histology</li>
          <li>Progress through Benign lesions before approaching Atypical patterns</li>
          <li>Master In Situ and Invasive carcinomas sequentially</li>
          <li>Integrate Biomarker interpretation throughout your learning</li>
          <li>Use Cases and Assessment to test your knowledge</li>
          <li>Review Pitfalls to avoid common diagnostic errors</li>
        </ol>
      </div>
    </div>
  );
}
