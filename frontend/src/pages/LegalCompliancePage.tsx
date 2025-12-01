import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Scale, Shield, FileText, Database, AlertTriangle } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

/**
 * Legal & Compliance page component
 * Provides comprehensive legal information including terms, privacy policy, disclaimers, and liability limitations
 */
export default function LegalCompliancePage() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Page header */}
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Legal & Compliance</h2>
        <p className="text-muted-foreground mt-1">Terms, policies, and legal information</p>
      </div>

      {/* Legal overview card */}
      <Card className="border-primary/30 bg-gradient-to-br from-primary/5 to-primary/10 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Scale className="h-5 w-5 text-primary" />
            Legal Framework
          </CardTitle>
          <CardDescription>
            SmartReprice is committed to transparency, ethical practices, and legal compliance in all pricing recommendations
          </CardDescription>
        </CardHeader>
      </Card>

      {/* Tabbed legal content */}
      <Tabs defaultValue="terms" className="space-y-6">
        <TabsList className="grid w-full grid-cols-2 lg:grid-cols-5 backdrop-blur-sm bg-muted/50">
          <TabsTrigger value="terms" className="transition-all duration-200">
            <FileText className="h-4 w-4 mr-2" />
            Terms of Use
          </TabsTrigger>
          <TabsTrigger value="privacy" className="transition-all duration-200">
            <Shield className="h-4 w-4 mr-2" />
            Privacy Policy
          </TabsTrigger>
          <TabsTrigger value="disclaimer" className="transition-all duration-200">
            <AlertTriangle className="h-4 w-4 mr-2" />
            Disclaimer
          </TabsTrigger>
          <TabsTrigger value="data" className="transition-all duration-200">
            <Database className="h-4 w-4 mr-2" />
            Data Usage
          </TabsTrigger>
          <TabsTrigger value="liability" className="transition-all duration-200">
            <Scale className="h-4 w-4 mr-2" />
            Liability
          </TabsTrigger>
        </TabsList>

        {/* Terms of Use */}
        <TabsContent value="terms" className="space-y-6">
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Terms of Use</CardTitle>
              <CardDescription>Last updated: December 1, 2025</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <section>
                <h3 className="font-semibold text-base mb-2">1. Acceptance of Terms</h3>
                <p className="text-muted-foreground">
                  By accessing and using SmartReprice, you accept and agree to be bound by these Terms of Use. 
                  If you do not agree to these terms, please do not use this application.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">2. Service Description</h3>
                <p className="text-muted-foreground">
                  SmartReprice provides AI-powered pricing recommendations for e-commerce products. All recommendations 
                  are advisory only and require human review and approval before implementation.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">3. User Responsibilities</h3>
                <p className="text-muted-foreground mb-2">You are responsible for:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>Reviewing all AI-generated pricing recommendations before implementation</li>
                  <li>Ensuring compliance with applicable laws and marketplace policies</li>
                  <li>Maintaining accurate product and pricing information</li>
                  <li>Making final pricing decisions based on your business judgment</li>
                </ul>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">4. Prohibited Uses</h3>
                <p className="text-muted-foreground mb-2">You may not use SmartReprice to:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>Engage in price fixing or anti-competitive practices</li>
                  <li>Violate marketplace terms of service or pricing policies</li>
                  <li>Manipulate prices in a deceptive or fraudulent manner</li>
                  <li>Automatically apply pricing changes without human review</li>
                </ul>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">5. Modifications</h3>
                <p className="text-muted-foreground">
                  We reserve the right to modify these terms at any time. Continued use of the application 
                  after changes constitutes acceptance of the modified terms.
                </p>
              </section>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Privacy Policy */}
        <TabsContent value="privacy" className="space-y-6">
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Privacy Policy</CardTitle>
              <CardDescription>Last updated: December 1, 2025</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <section>
                <h3 className="font-semibold text-base mb-2">1. Information We Collect</h3>
                <p className="text-muted-foreground mb-2">We collect the following information:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>Product information (titles, descriptions, SKUs, prices, stock levels)</li>
                  <li>Competitor pricing data you provide</li>
                  <li>User actions and interactions with pricing recommendations</li>
                  <li>Audit logs of pricing decisions and approvals</li>
                </ul>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">2. How We Use Your Information</h3>
                <p className="text-muted-foreground mb-2">Your information is used to:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>Generate AI-powered pricing recommendations</li>
                  <li>Maintain audit trails for compliance purposes</li>
                  <li>Improve the accuracy and relevance of recommendations</li>
                  <li>Provide customer support and troubleshooting</li>
                </ul>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">3. Data Storage and Security</h3>
                <p className="text-muted-foreground">
                  All data is stored on the Internet Computer blockchain with cryptographic security. 
                  We implement industry-standard security measures to protect your information from unauthorized access, 
                  alteration, or disclosure.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">4. Data Sharing</h3>
                <p className="text-muted-foreground">
                  We do not sell, trade, or share your product data or pricing information with third parties. 
                  Your data remains private and is used solely for providing the SmartReprice service to you.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">5. Your Rights</h3>
                <p className="text-muted-foreground mb-2">You have the right to:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>Access your stored data at any time</li>
                  <li>Request deletion of your data</li>
                  <li>Export your data in a portable format</li>
                  <li>Opt out of data collection (which may limit functionality)</li>
                </ul>
              </section>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pricing Recommendation Disclaimer */}
        <TabsContent value="disclaimer" className="space-y-6">
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Pricing Recommendation Disclaimer</CardTitle>
              <CardDescription>Important information about AI-generated recommendations</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <section>
                <h3 className="font-semibold text-base mb-2">1. Advisory Nature of Recommendations</h3>
                <p className="text-muted-foreground">
                  All pricing recommendations provided by SmartReprice are <strong>suggestions only</strong> and are 
                  <strong>not automatic</strong>. These recommendations are generated by AI algorithms based on the data 
                  you provide and do not constitute financial, legal, or business advice.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">2. Human Approval Required</h3>
                <p className="text-muted-foreground">
                  You must review and explicitly approve each pricing recommendation before implementation. 
                  SmartReprice does not automatically apply price changes to your products or marketplace listings.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">3. No Guarantee of Results</h3>
                <p className="text-muted-foreground">
                  We make no guarantees regarding the accuracy, effectiveness, or profitability of our pricing recommendations. 
                  Actual results may vary based on market conditions, demand elasticity, competitive responses, and other factors 
                  beyond our control or prediction.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">4. Your Responsibility</h3>
                <p className="text-muted-foreground mb-2">You are solely responsible for:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>Evaluating the suitability of each recommendation for your business</li>
                  <li>Ensuring compliance with marketplace policies and legal requirements</li>
                  <li>Considering market conditions, customer relationships, and business strategy</li>
                  <li>All final pricing decisions and their consequences</li>
                </ul>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">5. Data Limitations</h3>
                <p className="text-muted-foreground">
                  Recommendations are based on the data you provide. Inaccurate, incomplete, or outdated data may result 
                  in suboptimal recommendations. We cannot verify the accuracy of competitor pricing or other external data 
                  you input into the system.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">6. Market Dynamics</h3>
                <p className="text-muted-foreground">
                  Pricing recommendations do not account for all market factors including seasonal variations, promotional 
                  activities, supply chain disruptions, economic conditions, or changes in consumer behavior. You should 
                  consider these factors when making pricing decisions.
                </p>
              </section>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Data Usage Notice */}
        <TabsContent value="data" className="space-y-6">
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Data Usage Notice</CardTitle>
              <CardDescription>How your data is processed and used</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <section>
                <h3 className="font-semibold text-base mb-2">1. Data Processing</h3>
                <p className="text-muted-foreground">
                  SmartReprice processes your product and pricing data to generate AI-powered recommendations. 
                  This processing occurs on the Internet Computer blockchain and is secured by cryptographic protocols.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">2. Audit Logging</h3>
                <p className="text-muted-foreground mb-2">We maintain audit logs that track:</p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4">
                  <li>User approvals or rejections of AI pricing suggestions</li>
                  <li>Product information updates and modifications</li>
                  <li>Optimization runs and their parameters</li>
                  <li>Timestamps and user identifiers for all actions</li>
                </ul>
                <p className="text-muted-foreground mt-2">
                  These logs are maintained for compliance, troubleshooting, and service improvement purposes.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">3. Data Retention</h3>
                <p className="text-muted-foreground">
                  Product data and audit logs are retained for as long as you maintain an active account. 
                  You may request deletion of your data at any time, subject to legal retention requirements.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">4. AI Model Training</h3>
                <p className="text-muted-foreground">
                  Your data may be used in aggregate and anonymized form to improve our AI recommendation algorithms. 
                  Individual product details and pricing information are never shared or used in identifiable form.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">5. Third-Party Access</h3>
                <p className="text-muted-foreground">
                  We do not provide third-party access to your data. All processing occurs within the SmartReprice 
                  application on the Internet Computer blockchain. We do not integrate with external analytics or 
                  advertising services that would have access to your product data.
                </p>
              </section>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Liability Limitations */}
        <TabsContent value="liability" className="space-y-6">
          <Card className="backdrop-blur-sm bg-card/50 border-border/50">
            <CardHeader>
              <CardTitle>Liability Limitations</CardTitle>
              <CardDescription>Legal protections and user responsibilities</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm">
              <section>
                <h3 className="font-semibold text-base mb-2">1. No Warranty</h3>
                <p className="text-muted-foreground">
                  SmartReprice is provided "as is" without warranties of any kind, either express or implied. 
                  We do not warrant that the service will be uninterrupted, error-free, or that recommendations 
                  will be accurate or profitable.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">2. Limitation of Liability</h3>
                <p className="text-muted-foreground">
                  To the maximum extent permitted by law, SmartReprice and its operators shall not be liable for any 
                  indirect, incidental, special, consequential, or punitive damages, including but not limited to:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4 mt-2">
                  <li>Lost profits or revenue</li>
                  <li>Loss of business opportunities</li>
                  <li>Damage to business reputation</li>
                  <li>Costs of procurement of substitute services</li>
                  <li>Data loss or corruption</li>
                </ul>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">3. User Responsibility for Pricing Decisions</h3>
                <p className="text-muted-foreground">
                  You acknowledge and agree that you are solely responsible for all pricing decisions made for your products. 
                  SmartReprice provides recommendations only; you make the final decisions and bear all responsibility for 
                  the outcomes of those decisions.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">4. Compliance with Laws and Policies</h3>
                <p className="text-muted-foreground">
                  You are responsible for ensuring that your use of SmartReprice and your pricing practices comply with 
                  all applicable laws, regulations, and marketplace policies. This includes but is not limited to:
                </p>
                <ul className="list-disc list-inside space-y-1 text-muted-foreground ml-4 mt-2">
                  <li>Antitrust and competition laws</li>
                  <li>Consumer protection regulations</li>
                  <li>Marketplace terms of service</li>
                  <li>Price discrimination laws</li>
                  <li>Tax and accounting requirements</li>
                </ul>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">5. Indemnification</h3>
                <p className="text-muted-foreground">
                  You agree to indemnify and hold harmless SmartReprice and its operators from any claims, damages, 
                  losses, or expenses (including legal fees) arising from your use of the service, your pricing decisions, 
                  or your violation of these terms or applicable laws.
                </p>
              </section>
              <Separator />
              <section>
                <h3 className="font-semibold text-base mb-2">6. Dispute Resolution</h3>
                <p className="text-muted-foreground">
                  Any disputes arising from your use of SmartReprice shall be resolved through binding arbitration in 
                  accordance with the rules of the American Arbitration Association. You waive any right to participate 
                  in a class action lawsuit or class-wide arbitration.
                </p>
              </section>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
