import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card'

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-16">
        {/* Header */}
        <header className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Multi-Tenant SaaS Notes
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Secure, scalable note-taking application with role-based access control
            and subscription-based feature gating for multiple organizations.
          </p>
        </header>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">🔒 Secure Multi-Tenancy</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Complete data isolation between tenants with robust authentication
                and authorization systems.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">👥 Role-Based Access</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Admin and Member roles with different permissions and access levels
                to ensure proper governance.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">📈 Subscription Plans</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">
                Free plan with basic features and Pro plan with unlimited access
                and advanced capabilities.
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Demo Accounts */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-16">
          <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">
            Demo Accounts
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Acme Corp</h3>
              <div className="space-y-3">
                <div className="bg-gray-50 p-3 rounded">
                  <p><strong>Admin:</strong> admin@acme.test</p>
                  <p><strong>Password:</strong> password</p>
                  <p className="text-sm text-gray-600">Full tenant access</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <p><strong>Member:</strong> user@acme.test</p>
                  <p><strong>Password:</strong> password</p>
                  <p className="text-sm text-gray-600">Basic user access</p>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-gray-800 mb-4">Globex Inc</h3>
              <div className="space-y-3">
                <div className="bg-gray-50 p-3 rounded">
                  <p><strong>Admin:</strong> admin@globex.test</p>
                  <p><strong>Password:</strong> password</p>
                  <p className="text-sm text-gray-600">Full tenant access</p>
                </div>
                <div className="bg-gray-50 p-3 rounded">
                  <p><strong>Member:</strong> user@globex.test</p>
                  <p><strong>Password:</strong> password</p>
                  <p className="text-sm text-gray-600">Basic user access</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="space-x-4">
            <Link href="/auth/login">
              <Button variant="primary" size="lg">
                Sign In
              </Button>
            </Link>
            <Link href="/auth/register">
              <Button variant="secondary" size="lg">
                Create Account
              </Button>
            </Link>
          </div>
          <p className="mt-4 text-sm text-gray-500">
            Use the demo accounts above or create your own organization
          </p>
        </div>
      </div>
    </div>
  )
}