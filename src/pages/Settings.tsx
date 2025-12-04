import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useThemeStore } from '@/store/useThemeStore';
import { Sun, Moon } from 'lucide-react';

export default function Settings() {
  const { theme, toggleTheme } = useThemeStore();

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Settings</h1>
        <p className="text-muted-foreground">
          Customize your learning experience
        </p>
      </div>

      {/* Theme Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>
            Customize the visual appearance of the application
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <div className="text-sm font-medium">Theme</div>
              <div className="text-sm text-muted-foreground">
                Switch between light and dark mode
              </div>
            </div>
            <Button
              variant="outline"
              size="default"
              onClick={toggleTheme}
              className="flex items-center gap-2"
            >
              {theme === 'dark' ? (
                <>
                  <Sun size={16} />
                  Light Mode
                </>
              ) : (
                <>
                  <Moon size={16} />
                  Dark Mode
                </>
              )}
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* About Section */}
      <Card>
        <CardHeader>
          <CardTitle>About the App</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h3 className="font-semibold mb-2">Breast & Biomarker Master</h3>
            <p className="text-sm text-muted-foreground">
              A comprehensive educational platform designed for pathology residents and fellows
              to master breast pathology and biomarker interpretation through structured learning,
              pattern recognition, and synthetic case-based practice.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Features</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Comprehensive coverage from benign to malignant breast lesions</li>
              <li>Detailed biomarker interpretation (ER/PR/HER2, E-cadherin, Ki-67)</li>
              <li>Interactive learning tools and simulators</li>
              <li>Integrated synthetic cases for practice</li>
              <li>Session-based assessments with immediate feedback</li>
              <li>Offline-ready progressive web app</li>
              <li>Mobile-first responsive design</li>
              <li>Dark mode for comfortable extended learning</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Learning Objectives</h4>
            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
              <li>Recognize and differentiate benign proliferative breast lesions</li>
              <li>Distinguish atypical hyperplasia from in situ carcinoma</li>
              <li>Identify lobular vs ductal neoplasia patterns</li>
              <li>Understand ER/PR and HER2 scoring principles</li>
              <li>Apply biomarker results to diagnostic interpretation</li>
              <li>Build structured breast pathology reports</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Target Audience</h4>
            <p className="text-sm text-muted-foreground">
              This application is designed for pathology residents (PGY1-4), surgical pathology fellows,
              and pathologists seeking to enhance their understanding of breast pathology and biomarker interpretation.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Disclaimers */}
      <Card className="border-amber-500/50 bg-amber-500/5">
        <CardHeader>
          <CardTitle className="text-amber-900 dark:text-amber-100">
            Important Disclaimers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div>
            <h4 className="font-semibold mb-2 text-amber-900 dark:text-amber-100">
              Educational Use Only
            </h4>
            <p className="text-sm text-amber-900/80 dark:text-amber-100/80">
              This application is strictly for educational and training purposes. All content,
              including cases, images, diagrams, and interpretations, is synthetic and conceptual.
              This app is NOT intended for:
            </p>
            <ul className="list-disc list-inside text-sm text-amber-900/80 dark:text-amber-100/80 mt-2 space-y-1">
              <li>Clinical diagnosis or patient care decisions</li>
              <li>Treatment planning or guidance</li>
              <li>Replacement of formal pathology training</li>
              <li>Professional medical advice</li>
              <li>Laboratory guidance or protocols</li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-2 text-amber-900 dark:text-amber-100">
              Synthetic Content
            </h4>
            <p className="text-sm text-amber-900/80 dark:text-amber-100/80">
              All images, diagrams, and illustrations in this app are schematic representations
              created for educational purposes. They do not represent actual patient tissue,
              real microscopic images, or authentic pathology specimens. No patient health
              information (PHI) is included in this application.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-2 text-amber-900 dark:text-amber-100">
              No Data Collection
            </h4>
            <p className="text-sm text-amber-900/80 dark:text-amber-100/80">
              This application does not collect, store, or transmit any user data. All assessments
              are session-based only, and no progress is tracked or saved. Assessment scores are
              reset when you close or refresh the application.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-2 text-amber-900 dark:text-amber-100">
              Conceptual References
            </h4>
            <p className="text-sm text-amber-900/80 dark:text-amber-100/80">
              While content is conceptually aligned with WHO Breast Pathology guidelines and CAP
              reporting templates, users should always refer to official published guidelines,
              institutional protocols, and supervising pathologists for actual clinical practice.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-2 text-amber-900 dark:text-amber-100">
              Limitation of Liability
            </h4>
            <p className="text-sm text-amber-900/80 dark:text-amber-100/80">
              The creators and maintainers of this educational tool are not liable for any
              decisions, actions, or outcomes resulting from the use of this application.
              Always consult appropriate medical literature, guidelines, and expert supervision
              for actual patient care.
            </p>
          </div>

          <div className="pt-4 border-t border-amber-500/30">
            <p className="text-sm font-semibold text-amber-900 dark:text-amber-100">
              By using this application, you acknowledge that you understand and agree to these disclaimers.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Version Info */}
      <div className="text-center text-sm text-muted-foreground">
        <p>Version 1.0.0</p>
        <p className="mt-1">© 2024 Breast & Biomarker Master - Educational Platform</p>
      </div>
    </div>
  );
}
